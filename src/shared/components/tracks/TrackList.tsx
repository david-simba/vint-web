"use client";

import { EllipsisVertical, Play } from "lucide-react";
import { Cover } from "@/shared/components/ui/Cover";
import { IconButton } from "@/shared/components/ui/IconButton";
import { Wave } from "@/shared/components/ui/Wave";
import { player, useCurrentTrack, usePlayer } from "@/shared/store/player";
import { openTrackMenu } from "@/shared/store/trackMenu";
import type { Track } from "@/shared/types";
import { FavoriteButton } from "./FavoriteButton";

/** Al tocar una canción, la lista entera pasa a ser la cola. */
export function TrackList({
  tracks,
  playlistId,
  queued,
  onPlay = (i) => player.play(tracks, i),
}: {
  tracks: Track[];
  playlistId?: string;
  /** La lista es la cola: sus canciones no se pueden volver a encolar. */
  queued?: boolean;
  onPlay?: (index: number) => void;
}) {
  const current = useCurrentTrack();
  const playing = usePlayer((s) => s.playing);
  return (
    <ul>
      {tracks.map((track, i) => {
        const active = current?.id === track.id;
        return (
          <li key={`${track.id}-${i}`} className={`group flex items-center gap-1 rounded-xl ${active ? "bg-ink/10" : "hover:bg-ink/5"}`}>
            <button type="button" onClick={() => onPlay(i)} className="flex min-w-0 flex-1 items-center gap-3 p-2 text-left">
              <span className="relative size-14 shrink-0">
                <Cover src={track.albumImageUrl} className="size-full" />
                <span
                  aria-hidden
                  className={`absolute inset-0 grid place-items-center rounded-lg bg-page/60 ${active ? "" : "opacity-0 group-hover:opacity-100"}`}
                >
                  {active ? <Wave playing={playing} className="h-5 w-5 text-accent" /> : <Play className="size-5 fill-current" />}
                </span>
              </span>
              <span className="min-w-0">
                <span className={`block truncate font-bold ${active ? "text-accent" : ""}`}>{track.title}</span>
                <span className="block truncate text-sm text-muted">{track.artist}</span>
              </span>
            </button>
            <span className="hidden text-sm text-muted tabular-nums @lg:block">{track.durationText}</span>
            <FavoriteButton track={track} />
            <IconButton label={`Más opciones de ${track.title}`} onClick={() => openTrackMenu({ track, playlistId, queued })}>
              <EllipsisVertical className="size-5 text-muted" />
            </IconButton>
          </li>
        );
      })}
    </ul>
  );
}
