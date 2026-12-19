import { create } from "zustand";
import { createBackupPlayer } from "@/core/audio/backup";
import { getQueryClient } from "@/core/query/queryClient";
import { createYouTubePlayer, YT_STATE, type YTPlayer } from "@/core/youtube/iframe";
import { queueQuery } from "@/shared/api/queries";
import type { JamCommand, JamSnapshot, Track } from "@/shared/types";
import { library } from "./library";
import { clearSession, readSession, writeSession } from "./session";

export type Repeat = "off" | "all" | "one";

type PlayerState = {
  queue: Track[];
  index: number;
  playing: boolean;
  time: number;
  duration: number;
  shuffle: boolean;
  repeat: Repeat;
  expanded: boolean;
  tab: "lyrics" | "queue";
  volume: number;
  /** Videoclip que suena en lugar de la canción, si se eligió verlo. */
  clip: string | null;
  notice: string | null;
};

/** Cada componente se suscribe solo a lo que lee: `usePlayer((s) => s.playing)`. */
export const usePlayer = create<PlayerState>()(() => ({
  queue: [],
  index: 0,
  playing: false,
  time: 0,
  duration: 0,
  shuffle: false,
  repeat: "off",
  expanded: false,
  tab: "lyrics",
  volume: 100,
  clip: null,
  notice: null,
}));

export const useCurrentTrack = () => usePlayer((s) => s.queue[s.index] as Track | undefined);

const get = usePlayer.getState;
const set = usePlayer.setState;

// Lo que no se pinta se queda fuera del store.
// `yt` es el que está sonando: casi siempre YouTube, y el respaldo cuando YouTube rechaza la canción.
let yt: YTPlayer | null = null;
let youtube: YTPlayer | null = null;
let backup: YTPlayer | null = null;
let mounted = false;
let failures = 0;
// Con sala activa, los controles no tocan el reproductor: piden el cambio a la sala y esperan su respuesta.
let room: ((command: JamCommand) => void) | null = null;
let lastSnapshot: JamSnapshot | null = null;
let shouldPlay = true;
// Si el iframe ya tiene cargada la canción actual de la sala.
let loaded = false;
// Orden previo al modo aleatorio, para poder deshacerlo.
let ordered: Track[] = [];

/** Crea el iframe de YouTube dentro de `host`. Solo una vez: moverlo o recrearlo corta el audio. */
export function mountPlayer(host: HTMLElement) {
  if (mounted) return;
  mounted = true;
  keepSession();

  // Cada reproductor solo cuenta mientras es el activo: al cambiar, el otro aún avisa que se detuvo.
  backup = createBackupPlayer({
    onStateChange: (state) => yt === backup && onState(state),
    onError: () => yt === backup && giveUp(),
  });

  createYouTubePlayer(host, {
    onReady: (ready) => {
      yt = youtube = ready;
      yt.setVolume(get().volume);
      backup!.setVolume(get().volume);
      if (lastSnapshot) sync(lastSnapshot);
      else if (get().playing) load();
      else cue();
      window.setInterval(() => {
        // Recién cargado el video, YouTube aún no tiene tiempos y devuelve undefined.
        if (get().playing) set({ time: yt!.getCurrentTime() || 0, duration: yt!.getDuration() || 0 });
      }, 250);
    },
    onStateChange: (state) => yt === youtube && onState(state),
    // Video borrado o con la reproducción fuera de YouTube desactivada.
    onError: () => {
      if (yt !== youtube) return;
      const track = get().queue[get().index];
      // El videoclip falló: se vuelve a la canción.
      if (get().clip && track) {
        set({ clip: null, time: 0, duration: 0, notice: "Ese videoclip no se puede ver aquí" });
        return yt!.loadVideoById(track.id);
      }
      if (!track) return;
      youtube!.stopVideo();
      yt = backup;
      yt!.loadVideoById(track.id, get().time);
    },
    onLoadError: () => set({ notice: "No se pudo cargar el reproductor de YouTube" }),
  });
}

function onState(state: number) {
  if (state === YT_STATE.playing) failures = 0;
  // `loadVideoById` siempre reproduce: si la sala está en pausa, se detiene al arrancar.
  if (room && state === YT_STATE.playing && !shouldPlay) yt?.pauseVideo();
  if (state === YT_STATE.ended) onEnded();
  else set({ playing: state === YT_STATE.playing || state === YT_STATE.buffering });
}

/** Ni YouTube ni el respaldo pudieron con la canción. */
function giveUp() {
  if (room) return skip();
  failures += 1;
  const stop = failures >= 4 || get().index >= get().queue.length - 1;
  set({ playing: false, notice: stop ? "No se pudo reproducir" : "No se pudo reproducir esa canción, paso a la siguiente" });
  if (!stop) player.jumpTo(get().index + 1);
}

/** Cada canción nueva se intenta primero en YouTube. */
function backToYouTube() {
  if (yt !== backup) return;
  const old = yt!;
  yt = youtube;
  old.stopVideo();
}

/** Pasa a la siguiente de la sala. `from` evita que dos oyentes la salten dos veces. */
function skip() {
  const { index, queue } = get();
  if (index < queue.length - 1) room?.({ type: "jump", index: index + 1, from: index });
  else room?.({ type: "pause", position: 0 });
}

/** Pide a la sala añadir la canción y le dice al usuario qué pasó con ella. */
function enqueue(track: Track, where: "play" | "next" | "end") {
  const { queue, index } = get();
  const at = queue.findIndex((t) => t.id === track.id);
  if (!queue.length) {
    room?.({ type: "add", track });
    return set({ notice: "Canción puesta en la sala" });
  }
  if (at === index) return set({ notice: "Esa canción ya está sonando" });
  if (at >= 0 && where === "end") return set({ notice: "Ya está en la cola de la sala" });
  room?.({ type: "add", track, next: where !== "end" });
  set({ notice: where === "end" ? "Añadida a la cola de la sala" : "Canción puesta en la cola, suena a continuación" });
}

function position() {
  return yt?.getCurrentTime() || 0;
}

/** Lleva el reproductor local a lo que dice la sala. */
function sync(snap: JamSnapshot) {
  lastSnapshot = snap;
  const before = get().queue[get().index];
  const track = snap.queue[snap.index];
  ordered = snap.queue;
  shouldPlay = snap.playing;
  set({ queue: snap.queue, index: snap.index, clip: null, shuffle: false, repeat: "off", notice: null });
  if (!yt) return;
  if (track?.id !== before?.id || !loaded) backToYouTube();
  if (!track) {
    yt.stopVideo();
    return set({ playing: false, time: 0, duration: 0 });
  }
  if (track.id !== before?.id || !loaded) {
    loaded = true;
    set({ time: snap.position, duration: 0 });
    yt.loadVideoById(track.id, snap.position);
    library.recordPlay(track);
    return;
  }
  const drift = Math.abs(position() - snap.position);
  if (snap.playing) {
    if (drift > 1.5) yt.seekTo(snap.position, true);
    yt.playVideo();
  } else {
    yt.pauseVideo();
    if (drift > 0.5) yt.seekTo(snap.position, true);
    set({ time: snap.position });
  }
}

function load() {
  const track = get().queue[get().index];
  if (!track) return;
  set({ time: 0, duration: 0, clip: null });
  backToYouTube();
  yt?.loadVideoById(track.id);
  library.recordPlay(track);
  void extendQueue();
}

/** Deja la canción lista en su minuto, sin reproducir: es lo que se recupera al recargar. */
function cue() {
  const track = get().queue[get().index];
  if (!track) return;
  yt?.cueVideoById(track.id, get().time);
  void extendQueue();
}

/** Recupera lo que sonaba y lo sigue guardando. En una sala manda la sala y no se toca lo guardado. */
function keepSession() {
  const saved = readSession();
  // Tras recargar dentro de una sala, su cola llega del servidor.
  if (saved && !room && !get().queue.length && !sessionStorage.getItem("vint:jam")) {
    const { ordered: before, ...state } = saved;
    ordered = before;
    set(state);
  }
  const save = () => {
    const { queue, index, time, duration, volume, shuffle, repeat, clip } = get();
    if (room || !queue.length) return;
    // El minuto de un videoclip no sirve para la canción.
    writeSession({ queue, index, time: clip ? 0 : time, duration: clip ? 0 : duration, volume, shuffle, repeat, ordered });
  };
  usePlayer.subscribe((s, prev) => {
    const changed =
      s.queue !== prev.queue ||
      s.index !== prev.index ||
      s.volume !== prev.volume ||
      s.shuffle !== prev.shuffle ||
      s.repeat !== prev.repeat ||
      s.playing !== prev.playing ||
      // El tiempo avanza cuatro veces por segundo: basta con guardarlo cada cinco.
      Math.floor(s.time / 5) !== Math.floor(prev.time / 5);
    if (changed) save();
  });
  window.addEventListener("pagehide", save);
}

/** Cuando queda poco en la cola, añade recomendaciones para que la música no se corte. */
async function extendQueue() {
  const { queue, index, repeat } = get();
  const last = queue.at(-1);
  if (room) return;
  // Con una sola canción no hay nada que repetir en la lista: igual se buscan relacionadas.
  if (!last || (repeat !== "off" && queue.length > 1) || index < queue.length - 2) return;
  try {
    const { tracks } = await getQueryClient().fetchQuery(queueQuery(last.id));
    // La cola pudo cambiar mientras esperábamos.
    const current = get().queue;
    if (current.at(-1)?.id !== last.id) return;
    const known = new Set(current.map((t) => t.id));
    const more = tracks.filter((t) => !known.has(t.id)).slice(0, 20);
    ordered = [...ordered, ...more];
    set({ queue: [...current, ...more] });
  } catch {
    // Sin recomendaciones: la cola termina donde estaba.
  }
}

function onEnded() {
  const { repeat, index, queue } = get();
  if (room) skip();
  else if (repeat === "one") {
    yt!.seekTo(0, true);
    yt!.playVideo();
  } else if (index < queue.length - 1) {
    player.jumpTo(index + 1);
  } else if (repeat === "all") {
    player.jumpTo(0);
  } else {
    set({ playing: false });
  }
}

function shuffled(tracks: Track[]) {
  const copy = [...tracks];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const player = {
  play(tracks: Track[], index = 0, shuffle = get().shuffle): void {
    if (!tracks.length) return;
    // En la sala nadie pisa la cola de los demás: la canción elegida suena a continuación.
    if (room) return enqueue(tracks[index], "play");
    ordered = tracks;
    const queue = shuffle ? [tracks[index], ...shuffled(tracks.filter((_, i) => i !== index))] : tracks;
    failures = 0;
    set({ queue, index: shuffle ? 0 : index, shuffle, playing: true, notice: null });
    load();
  },

  jumpTo(index: number) {
    if (index < 0 || index >= get().queue.length) return;
    if (room) return room({ type: "jump", index });
    set({ index, playing: true });
    load();
  },

  toggle() {
    if (!yt || !get().queue.length) return;
    const current = yt.getPlayerState();
    if (room) return room({ type: current === YT_STATE.playing || current === YT_STATE.buffering ? "pause" : "resume", position: position() });
    if (current === YT_STATE.playing || current === YT_STATE.buffering) yt.pauseVideo();
    else yt.playVideo();
  },

  next() {
    const { index, queue, repeat } = get();
    if (index < queue.length - 1) player.jumpTo(index + 1);
    else if (repeat === "all") player.jumpTo(0);
  },

  previous() {
    const { time, index } = get();
    if (time > 3 || index === 0) player.seek(0);
    else player.jumpTo(index - 1);
  },

  seek(seconds: number) {
    if (!yt) return;
    if (room) return room({ type: "seek", position: seconds });
    yt.seekTo(seconds, true);
    set({ time: seconds });
  },

  addNext(track: Track): void {
    if (room) return enqueue(track, "next");
    const state = get();
    if (!state.queue.length) return player.play([track]);
    const queue = state.queue.filter((t, i) => i === state.index || t.id !== track.id);
    const index = queue.indexOf(state.queue[state.index]);
    if (queue[index].id === track.id) return;
    queue.splice(index + 1, 0, track);
    ordered = [...ordered, track];
    set({ queue, index, notice: "Sonará a continuación" });
  },

  addToQueue(track: Track) {
    if (room) return enqueue(track, "end");
    const { queue } = get();
    if (!queue.length) return player.play([track]);
    if (queue.some((t) => t.id === track.id)) return set({ notice: "Ya está en la cola" });
    ordered = [...ordered, track];
    set({ queue: [...queue, track], notice: "Añadida a la cola" });
  },

  toggleShuffle() {
    if (room) return set({ notice: "En la sala el orden es el de la cola" });
    const { queue, index, shuffle } = get();
    const current = queue[index];
    if (!current) return set({ shuffle: !shuffle });
    if (shuffle) {
      const restored = [...new Map(ordered.map((t) => [t.id, t])).values()];
      set({ shuffle: false, queue: restored, index: Math.max(0, restored.findIndex((t) => t.id === current.id)) });
    } else {
      ordered = queue;
      set({ shuffle: true, queue: [...queue.slice(0, index + 1), ...shuffled(queue.slice(index + 1))] });
    }
  },

  cycleRepeat() {
    if (room) return set({ notice: "En la sala no se puede repetir" });
    const order: Repeat[] = ["off", "all", "one"];
    set({ repeat: order[(order.indexOf(get().repeat) + 1) % order.length] });
  },

  /** Cambia entre la canción y su videoclip. Cada uno dura distinto, así que empieza de cero. */
  toggleClip(videoId: string | null) {
    const { queue, index, clip } = get();
    const track = queue[index];
    const next = clip ? null : videoId;
    if (!yt || !track || room || next === clip) return;
    backToYouTube();
    set({ clip: next, time: 0, duration: 0, playing: true });
    yt!.loadVideoById(next ?? track.id);
  },

  setExpanded: (expanded: boolean, tab = get().tab) => set({ expanded, tab }),

  setVolume(volume: number) {
    youtube?.setVolume(volume);
    backup?.setVolume(volume);
    set({ volume });
  },

  notify: (notice: string) => set({ notice }),
  clearNotice: () => set({ notice: null }),

  /** Entra o sale de una sala. `send` es quien habla con el servidor; sin él, vuelve al modo normal. */
  bindRoom(send: ((command: JamCommand) => void) | null) {
    room = send;
    lastSnapshot = null;
    // Si ya suena algo, la primera respuesta de la sala solo corrige la posición en vez de recargar.
    loaded = !!send && get().queue.length > 0 && !get().clip;
    if (!send) {
      shouldPlay = true;
      backToYouTube();
      yt?.stopVideo();
      set({ queue: [], index: 0, playing: false, expanded: false, time: 0, duration: 0, clip: null });
    }
  },

  /** Aplica lo que dice la sala. */
  sync,

  close() {
    clearSession();
    backToYouTube();
    yt?.stopVideo();
    set({ queue: [], index: 0, playing: false, expanded: false, time: 0, duration: 0, clip: null });
  },
};
