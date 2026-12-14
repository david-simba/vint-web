"use client";

import { player, usePlayer } from "@/shared/store/player";
import { clock } from "./clock";

export function SeekBar({ inline }: { inline?: boolean }) {
  const time = usePlayer((s) => s.time);
  const duration = usePlayer((s) => s.duration);
  const ratio = duration ? time / duration : 0;
  const times = "text-xs font-bold text-ink/60 tabular-nums";
  const bar = (
    <input
      type="range"
      aria-label="Posición de la canción"
      aria-valuetext={clock(time)}
      min={0}
      max={duration || 1}
      step={1}
      value={time}
      onChange={(e) => player.seek(Number(e.target.value))}
      style={{ "--fill": `${ratio * 100}%` } as React.CSSProperties}
      className="slider min-w-0 flex-1"
    />
  );
  if (inline) {
    return (
      <div className="flex w-full items-center gap-3">
        <span className={`w-9 text-right ${times}`}>{clock(time)}</span>
        {bar}
        <span className={`w-9 ${times}`}>{clock(duration)}</span>
      </div>
    );
  }
  return (
    <div className="flex flex-col">
      {bar}
      <div className={`mt-1 flex justify-between ${times}`}>
        <span>{clock(time)}</span>
        <span>{clock(duration)}</span>
      </div>
    </div>
  );
}
