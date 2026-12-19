import { API_URL } from "@/core/config";
import { YT_STATE, type YTPlayer } from "@/core/youtube/iframe";

type Events = { onStateChange: (state: number) => void; onError: () => void };

const PAUSED = 2;

/**
 * Respaldo para cuando YouTube no deja reproducir una canción aquí: el audio lo sirve el backend (/stream).
 * Se maneja igual que el reproductor de YouTube para que la app no tenga que distinguirlos.
 */
export function createBackupPlayer(events: Events): YTPlayer {
  const audio = new Audio();
  let buffering = false;

  const emit = (state: number) => {
    buffering = state === YT_STATE.buffering;
    events.onStateChange(state);
  };
  audio.addEventListener("waiting", () => emit(YT_STATE.buffering));
  audio.addEventListener("playing", () => emit(YT_STATE.playing));
  audio.addEventListener("pause", () => !audio.ended && emit(PAUSED));
  audio.addEventListener("ended", () => emit(YT_STATE.ended));
  audio.addEventListener("error", () => audio.getAttribute("src") && events.onError());

  const play = () =>
    void audio.play().catch((error: Error) => {
      // El navegador pide un toque antes de sonar: queda en pausa. Un cambio de canción (AbortError) no importa.
      if (error.name === "NotAllowedError") emit(PAUSED);
    });

  const cue = (id: string, startSeconds = 0) => {
    audio.src = `${API_URL}/stream/${encodeURIComponent(id)}`;
    audio.currentTime = startSeconds;
  };

  return {
    cueVideoById: cue,
    loadVideoById(id, startSeconds) {
      cue(id, startSeconds);
      // El backend descarga la canción antes de responder: puede tardar.
      emit(YT_STATE.buffering);
      play();
    },
    playVideo: play,
    pauseVideo: () => audio.pause(),
    stopVideo() {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    },
    seekTo: (seconds) => void (audio.currentTime = seconds),
    getCurrentTime: () => audio.currentTime,
    getDuration: () => (Number.isFinite(audio.duration) ? audio.duration : 0),
    getPlayerState: () => (buffering ? YT_STATE.buffering : audio.paused ? PAUSED : YT_STATE.playing),
    setVolume: (volume) => void (audio.volume = volume / 100),
  };
}
