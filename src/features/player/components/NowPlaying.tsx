"use client";

import { X } from "lucide-react";
import { FavoriteButton } from "@/shared/components/tracks/FavoriteButton";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { IconButton } from "@/shared/components/ui/IconButton";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useCoverColor } from "@/shared/lib/coverColor";
import { player, useCurrentTrack, usePlayer } from "@/shared/store/player";
import { Empty } from "@/shared/components/ui/States";
import { ClipButton } from "./ClipButton";
import { Controls } from "./Controls";
import { Lyrics } from "./Lyrics";
import { SeekBar } from "./SeekBar";

export function NowPlaying() {
  const track = useCurrentTrack()!;
  const queue = usePlayer((s) => s.queue);
  const index = usePlayer((s) => s.index);
  const tab = usePlayer((s) => s.tab);
  const watching = usePlayer((s) => s.clip !== null);
  const tint = useCoverColor(track.albumImageUrl);

  return (
    <div
      role="dialog"
      aria-label="Reproductor"
      style={{ "--tint": tint } as React.CSSProperties}
      className="fixed inset-0 z-40 flex flex-col bg-page"
    >
      {/* La portada difuminada llena el fondo; el degradado encima deja el texto legible. */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        {track.albumImageUrl && (
          <div
            className="size-full scale-125 bg-cover bg-center opacity-60 blur-3xl saturate-150"
            style={{ backgroundImage: `url(${JSON.stringify(track.albumImageUrl)})` }}
          />
        )}
        <div className="absolute inset-0 bg-linear-to-b from-(--tint)/50 via-page/60 to-page" />
      </div>

      <div className="flex h-16 shrink-0 items-center justify-end gap-3 px-3 lg:absolute lg:top-0 lg:right-0">
        <ClipButton track={track} className="mr-auto lg:mr-0" />
        <IconButton label="Volver al mini reproductor" onClick={() => player.setExpanded(false)}>
          <X />
        </IconButton>
      </div>

      <div className="mt-[calc(var(--np-m)+1rem)] min-h-0 flex-1 overflow-y-auto px-4 pb-10 lg:mt-0 lg:grid lg:grid-cols-[repeat(2,var(--np-w))] lg:content-start lg:justify-center lg:gap-(--np-gap) lg:overflow-hidden lg:px-0 lg:pt-(--np-top) lg:pb-0">
        {/* El espacio superior es para la portada, que va fija encima. */}
        <div className="lg:pt-[calc(var(--np-w)+1rem)]">
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <p className="truncate text-2xl font-extrabold tracking-tight">{track.title}</p>
              <p className="truncate font-semibold text-ink/70">{track.artist}</p>
            </div>
            <FavoriteButton track={track} />
          </div>
          <div className="mt-3">
            <SeekBar />
          </div>
          <Controls large />
        </div>

        <div className="mt-6 lg:mt-0 lg:h-(--np-stack) lg:overflow-y-auto">
          <Tabs tabs={[["lyrics", "Letra"], ["queue", "A continuación"]]} value={tab} onChange={(t) => player.setExpanded(true, t)} />
          {tab === "lyrics" && watching ? (
            <Empty>La letra vuelve al salir del videoclip.</Empty>
          ) : tab === "lyrics" ? (
            <Lyrics key={track.id} track={track} />
          ) : (
            // Saltar dentro de la cola no la rehace.
            <TrackList queued tracks={queue.slice(index)} onPlay={(i) => player.jumpTo(index + i)} />
          )}
        </div>
      </div>
    </div>
  );
}
