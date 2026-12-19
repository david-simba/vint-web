"use client";

import { useEffect } from "react";
import { player, useCurrentTrack, usePlayer } from "@/shared/store/player";
import { MiniBar } from "./MiniBar";
import { NowPlaying } from "./NowPlaying";
import { PlayerBar } from "./PlayerBar";
import { useTabTitle } from "./useTabTitle";

export function PlayerDock() {
  const track = useCurrentTrack();
  const expanded = usePlayer((s) => s.expanded);
  const notice = usePlayer((s) => s.notice);
  const playing = usePlayer((s) => s.playing);
  useTabTitle(track && playing ? `${track.title} · ${track.artist}` : null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const busy = (e.target as HTMLElement).closest("input, textarea, button, a, dialog");
      if (e.code === "Space" && !busy) {
        e.preventDefault();
        player.toggle();
      }
      if (e.key === "Escape" && !busy) player.setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(player.clearNotice, 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <>
      {notice && (
        <p role="status" className="fixed top-3 left-1/2 z-[60] w-max max-w-[92vw] -translate-x-1/2 rounded-full bg-raised px-4 py-2 text-sm shadow-lg">
          {notice}
        </p>
      )}

      {track && expanded && <NowPlaying />}
      {track && !expanded && (
        <>
          <MiniBar />
          <PlayerBar />
        </>
      )}
    </>
  );
}
