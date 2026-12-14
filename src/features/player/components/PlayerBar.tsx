"use client";

import { ListMusic, Maximize2, MicVocal, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { FavoriteButton } from "@/shared/components/tracks/FavoriteButton";
import { Cover } from "@/shared/components/ui/Cover";
import { IconButton } from "@/shared/components/ui/IconButton";
import { player, useCurrentTrack, usePlayer } from "@/shared/store/player";
import { Controls } from "./Controls";
import { SeekBar } from "./SeekBar";

/** Barra de escritorio, a todo el ancho: canción, controles y extras. */
export function PlayerBar() {
  const track = useCurrentTrack()!;
  const volume = usePlayer((s) => s.volume);
  const VolumeIcon = volume === 0 ? VolumeX : Volume2;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 hidden h-24 grid-cols-[1fr_minmax(0,1.5fr)_1fr] items-center gap-4 bg-page px-4 lg:grid">
      <div className="flex min-w-0 items-center gap-3">
        <Cover src={track.albumImageUrl} className="size-14 shrink-0" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{track.title}</p>
          {track.artistId ? (
            <Link href={`/artist/${track.artistId}`} className="block truncate text-xs text-muted hover:text-ink hover:underline">
              {track.artist}
            </Link>
          ) : (
            <p className="truncate text-xs text-muted">{track.artist}</p>
          )}
        </div>
        <FavoriteButton track={track} />
      </div>

      <div className="min-w-0">
        <Controls />
        <SeekBar inline />
      </div>

      <div className="flex items-center justify-end gap-1">
        <IconButton label="Letra" onClick={() => player.setExpanded(true, "lyrics")}>
          <MicVocal className="size-5 text-muted" />
        </IconButton>
        <IconButton label="Cola de reproducción" onClick={() => player.setExpanded(true, "queue")}>
          <ListMusic className="size-5 text-muted" />
        </IconButton>
        <IconButton label={volume ? "Silenciar" : "Activar sonido"} onClick={() => player.setVolume(volume ? 0 : 100)}>
          <VolumeIcon className="size-5 text-muted" />
        </IconButton>
        <input
          type="range"
          aria-label="Volumen"
          min={0}
          max={100}
          value={volume}
          onChange={(e) => player.setVolume(Number(e.target.value))}
          style={{ "--fill": `${volume}%` } as React.CSSProperties}
          className="slider w-24"
        />
        <IconButton label="Pantalla completa" onClick={() => player.setExpanded(true)}>
          <Maximize2 className="size-4 text-muted" />
        </IconButton>
      </div>
    </div>
  );
}
