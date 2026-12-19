export type YTPlayer = {
  loadVideoById(id: string, startSeconds?: number): void;
  cueVideoById(id: string, startSeconds?: number): void;
  playVideo(): void;
  pauseVideo(): void;
  stopVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  setVolume(volume: number): void;
};

export const YT_STATE = { ended: 0, playing: 1, buffering: 3 } as const;

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, options: object) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  }
}

type Events = {
  onReady: (player: YTPlayer) => void;
  onStateChange: (state: number) => void;
  onError: () => void;
  onLoadError: () => void;
};

/** Carga la API de YouTube y crea el iframe dentro de `host`. */
export function createYouTubePlayer(host: HTMLElement, events: Events) {
  const target = document.createElement("div");
  host.appendChild(target);

  const create = () => {
    const player: YTPlayer = new window.YT!.Player(target, {
      width: "100%",
      height: "100%",
      // Sin los controles de YouTube: la app tiene los suyos.
      playerVars: { playsinline: 1, rel: 0, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3 },
      events: {
        onReady: () => events.onReady(player),
        onStateChange: (e: { data: number }) => events.onStateChange(e.data),
        onError: events.onError,
      },
    });
  };

  if (window.YT?.Player) return create();
  window.onYouTubeIframeAPIReady = create;
  const script = document.createElement("script");
  script.src = "https://www.youtube.com/iframe_api";
  script.onerror = events.onLoadError;
  document.head.appendChild(script);
}
