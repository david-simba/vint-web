"use client";

import { SkipForward } from "lucide-react";
import { FavoriteButton } from "@/shared/components/tracks/FavoriteButton";
import { Cover } from "@/shared/components/ui/Cover";
import { IconButton } from "@/shared/components/ui/IconButton";
import { useCoverColor } from "@/shared/lib/coverColor";
import { player, useCurrentTrack, usePlayer } from "@/shared/store/player";
import { PlayButton } from "./PlayButton";

/** Barra de celular, de borde a borde sobre la navegación. */
export function MiniBar() {
  const track = useCurrentTrack()!;
  const tint = useCoverColor(track.albumImageUrl);
  const ratio = usePlayer((s) => (s.duration ? s.time / s.duration : 0));
  return (
    <div
      style={{ "--tint": tint } as React.CSSProperties}
      className="fixed inset-x-0 bottom-16 z-30 flex h-18 items-center gap-1 bg-[color-mix(in_srgb,var(--tint)_45%,#141418)] px-3 lg:hidden"
    >
      <button type="button" onClick={() => player.setExpanded(true)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
        <Cover src={track.albumImageUrl} className="size-12 shrink-0" />
        <span className="min-w-0">
          <span className="block truncate font-bold">{track.title}</span>
          <span className="block truncate text-sm text-ink/70">{track.artist}</span>
        </span>
      </button>
      <FavoriteButton track={track} />
      <PlayButton />
      <IconButton label="Siguiente" onClick={player.next}>
        <SkipForward className="size-5 fill-current" />
      </IconButton>
      <div className="absolute bottom-0 left-0 h-0.5 bg-ink" style={{ width: `${ratio * 100}%` }} />
    </div>
  );
}
