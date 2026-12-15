import { create } from "zustand";
import { getQueryClient } from "@/core/query/queryClient";
import { createYouTubePlayer, YT_STATE, type YTPlayer } from "@/core/youtube/iframe";
import { queueQuery } from "@/shared/api/queries";
import type { Track } from "@/shared/types";
import { library } from "./library";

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
  notice: null,
}));

export const useCurrentTrack = () => usePlayer((s) => s.queue[s.index] as Track | undefined);

const get = usePlayer.getState;
const set = usePlayer.setState;

// Lo que no se pinta se queda fuera del store.
let yt: YTPlayer | null = null;
let mounted = false;
let failures = 0;
// Orden previo al modo aleatorio, para poder deshacerlo.
let ordered: Track[] = [];

/** Crea el iframe de YouTube dentro de `host`. Solo una vez: moverlo o recrearlo corta el audio. */
export function mountPlayer(host: HTMLElement) {
  if (mounted) return;
  mounted = true;

  createYouTubePlayer(host, {
    onReady: (player) => {
      yt = player;
      yt.setVolume(get().volume);
      if (get().queue.length) load();
      window.setInterval(() => {
        // Recién cargado el video, YouTube aún no tiene tiempos y devuelve undefined.
        if (get().playing) set({ time: player.getCurrentTime() || 0, duration: player.getDuration() || 0 });
      }, 250);
    },
    onStateChange: (state) => {
      if (state === YT_STATE.playing) failures = 0;
      if (state === YT_STATE.ended) onEnded();
      else set({ playing: state === YT_STATE.playing || state === YT_STATE.buffering });
    },
    // Video borrado o con la reproducción fuera de YouTube desactivada.
    onError: () => {
      failures += 1;
      const stop = failures >= 4 || get().index >= get().queue.length - 1;
      set({
        playing: false,
        notice: stop ? "No se pudo reproducir" : "Esa canción no está disponible aquí, paso a la siguiente",
      });
      if (!stop) player.jumpTo(get().index + 1);
    },
    onLoadError: () => set({ notice: "No se pudo cargar el reproductor de YouTube" }),
  });
}

function load() {
  const track = get().queue[get().index];
  if (!track) return;
  set({ time: 0, duration: 0 });
  yt?.loadVideoById(track.id);
  library.recordPlay(track);
  void extendQueue();
}

/** Cuando queda poco en la cola, añade recomendaciones para que la música no se corte. */
async function extendQueue() {
  const { queue, index, repeat } = get();
  const last = queue.at(-1);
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
  if (repeat === "one") {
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
  play(tracks: Track[], index = 0, shuffle = get().shuffle) {
    if (!tracks.length) return;
    ordered = tracks;
    const queue = shuffle ? [tracks[index], ...shuffled(tracks.filter((_, i) => i !== index))] : tracks;
    failures = 0;
    set({ queue, index: shuffle ? 0 : index, shuffle, playing: true, notice: null });
    load();
  },

  jumpTo(index: number) {
    if (index < 0 || index >= get().queue.length) return;
    set({ index, playing: true });
    load();
  },

  toggle() {
    if (!yt || !get().queue.length) return;
    const current = yt.getPlayerState();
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
    yt.seekTo(seconds, true);
    set({ time: seconds });
  },

  addNext(track: Track) {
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
    const { queue } = get();
    if (!queue.length) return player.play([track]);
    if (queue.some((t) => t.id === track.id)) return set({ notice: "Ya está en la cola" });
    ordered = [...ordered, track];
    set({ queue: [...queue, track], notice: "Añadida a la cola" });
  },

  toggleShuffle() {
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
    const order: Repeat[] = ["off", "all", "one"];
    set({ repeat: order[(order.indexOf(get().repeat) + 1) % order.length] });
  },

  setExpanded: (expanded: boolean, tab = get().tab) => set({ expanded, tab }),

  setVolume(volume: number) {
    yt?.setVolume(volume);
    set({ volume });
  },

  notify: (notice: string) => set({ notice }),
  clearNotice: () => set({ notice: null }),

  close() {
    yt?.stopVideo();
    set({ queue: [], index: 0, playing: false, expanded: false, time: 0, duration: 0 });
  },
};
