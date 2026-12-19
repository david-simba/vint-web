"use client";

import { ChevronDown, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { FavoriteButton } from "@/shared/components/tracks/FavoriteButton";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { Cover } from "@/shared/components/ui/Cover";
import { IconButton } from "@/shared/components/ui/IconButton";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useBackClose } from "@/shared/lib/backClose";
import { useCoverColor } from "@/shared/lib/coverColor";
import { player, useCurrentTrack, usePlayer } from "@/shared/store/player";
import { Empty } from "@/shared/components/ui/States";
import { ClipButton } from "./ClipButton";
import { Controls } from "./Controls";
import { Lyrics, LyricsCard } from "./Lyrics";
import { PlayButton } from "./PlayButton";
import { SeekBar } from "./SeekBar";
import type { Track } from "@/shared/types";

const WIDE = "(min-width: 64rem)";

function useWide() {
  return useSyncExternalStore(
    (change) => {
      const query = window.matchMedia(WIDE);
      query.addEventListener("change", change);
      return () => query.removeEventListener("change", change);
    },
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
}

export function NowPlaying() {
  const track = useCurrentTrack()!;
  const queue = usePlayer((s) => s.queue);
  const index = usePlayer((s) => s.index);
  const tab = usePlayer((s) => s.tab);
  const watching = usePlayer((s) => s.clip !== null);
  const tint = useCoverColor(track.albumImageUrl);
  const wide = useWide();
  const [reading, setReading] = useState(false);
  const [all, setAll] = useState(false);
  const next = queue.slice(index + 1);
  // En celular, "atrás" cierra primero la letra y después el reproductor.
  useBackClose(1, !wide, () => player.setExpanded(false));
  useBackClose(2, !wide && reading && !watching, () => setReading(false));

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

      <div
        className={`min-h-0 flex-1 overflow-y-auto px-4 pb-10 lg:mt-0 lg:grid lg:grid-cols-[repeat(2,var(--np-w))] lg:content-start lg:justify-center lg:gap-(--np-gap) lg:overflow-hidden lg:px-0 lg:pt-(--np-top) lg:pb-0 ${
          // El videoclip queda fijo arriba; la portada, en cambio, se desplaza con todo.
          watching ? "mt-[calc(var(--np-video)+1rem)]" : ""
        }`}
      >
        {/* El espacio superior es para la portada, que en escritorio va fija encima. */}
        <div className="mx-auto w-full max-w-md lg:max-w-none lg:pt-[calc(var(--np-w)+1rem)]">
          {!wide && !watching && (
            <button type="button" onClick={player.toggle} aria-label="Reproducir o pausar" className="mx-auto mb-6 block aspect-square w-[min(100%,48dvh)]">
              <Cover src={track.albumImageUrl} className="size-full shadow-2xl" />
            </button>
          )}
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

        {wide ? (
          <div className="h-(--np-stack) overflow-y-auto">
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
        ) : (
          <div className="mx-auto mt-4 w-full max-w-md">
            {!watching && <LyricsCard key={track.id} track={track} short onOpen={() => setReading(true)} />}
            {next.length > 0 && (
              <section className="mt-4 rounded-xl bg-surface p-2">
                <h2 className="p-2 text-sm">A continuación</h2>
                <TrackList queued tracks={all ? next : next.slice(0, 5)} onPlay={(i) => player.jumpTo(index + 1 + i)} />
                {next.length > 5 && (
                  <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="flex w-full items-center justify-center gap-1 rounded-xl py-3 text-sm font-bold hover:bg-ink/10">
                    {all ? "Ver menos" : `Ver todo (${next.length})`}
                    <ChevronDown aria-hidden className={`size-4 ${all ? "rotate-180" : ""}`} />
                  </button>
                )}
              </section>
            )}
          </div>
        )}
      </div>

      {!wide && reading && !watching && <LyricsScreen track={track} onClose={() => setReading(false)} />}
    </div>
  );
}

/** La letra completa en su propia pantalla, con lo justo para seguir la canción. */
function LyricsScreen({ track, onClose }: { track: Track; onClose: () => void }) {
  return (
    <div role="dialog" aria-label="Letra" className="fixed inset-0 z-[55] flex flex-col bg-[color-mix(in_srgb,var(--tint)_55%,#101014)] px-4 pb-6">
      <div className="flex h-16 shrink-0 items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-extrabold tracking-tight">{track.title}</p>
          <p className="truncate text-sm font-semibold text-ink/70">{track.artist}</p>
        </div>
        <IconButton label="Cerrar la letra" onClick={onClose}>
          <X />
        </IconButton>
      </div>
      <div className="min-h-0 flex-1">
        <Lyrics key={track.id} track={track} fill />
      </div>
      <SeekBar />
      <div className="flex justify-center">
        <PlayButton variant="large" />
      </div>
    </div>
  );
}
