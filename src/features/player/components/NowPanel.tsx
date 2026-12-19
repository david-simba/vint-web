"use client";

import Link from "next/link";
import { useCoverColor } from "@/shared/lib/coverColor";
import { player, usePlayer } from "@/shared/store/player";
import type { Track } from "@/shared/types";
import { LyricsCard } from "@/features/player/components/Lyrics";
import { ClipButton } from "@/features/player/components/ClipButton";
import { PlayerVideo } from "@/features/player/components/PlayerVideo";
import { FavoriteButton } from "@/shared/components/tracks/FavoriteButton";
import { TrackList } from "@/shared/components/tracks/TrackList";

/**
 * Panel derecho de escritorio, con el video dentro. Siempre está montado para no reiniciar el iframe:
 * en celular (y sin canción) sus cajas desaparecen con `contents` y el video se coloca solo.
 * Es `absolute` y no `fixed` para que el video a pantalla completa pueda quedar por encima de todo.
 */
export function NowPanel({ track, className = "" }: { track?: Track; className?: string }) {
  const queue = usePlayer((s) => s.queue);
  const index = usePlayer((s) => s.index);
  const tint = useCoverColor(track?.albumImageUrl);
  const watching = usePlayer((s) => s.clip !== null);
  const next = queue.slice(index + 1, index + 6);

  return (
    <aside
      aria-label="Sonando ahora"
      style={{ "--tint": tint } as React.CSSProperties}
      className={
        track
          ? `contents flex-col overflow-hidden rounded-xl bg-surface bg-linear-to-b from-(--tint)/45 to-surface to-60% lg:absolute lg:flex ${className}`
          : "contents"
      }
    >
      {track && (
        <div className="hidden h-14 shrink-0 items-center justify-between gap-2 px-4 lg:flex">
          <p className="truncate font-extrabold tracking-tight">Sonando ahora</p>
          <ClipButton track={track} />
        </div>
      )}
      <div className={track ? "contents lg:block lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain" : "contents"}>
        <div className={track ? "contents lg:mx-auto lg:block lg:aspect-square lg:w-[min(calc(100%-2rem),50vh)]" : "contents"}>
          <PlayerVideo />
        </div>
        {track && (
          <div className="hidden p-4 lg:block">
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-xl font-extrabold tracking-tight">{track.title}</p>
                {track.artistId ? (
                  <Link href={`/artist/${track.artistId}`} className="block truncate text-sm font-semibold text-ink/70 hover:underline">
                    {track.artist}
                  </Link>
                ) : (
                  <p className="truncate text-sm font-semibold text-ink/70">{track.artist}</p>
                )}
              </div>
              <FavoriteButton track={track} />
            </div>

            {/* La letra va al tiempo de la canción, no al del videoclip. */}
            {!watching && <LyricsCard key={track.id} track={track} />}

            {next.length > 0 && (
              <div className="mt-4 rounded-xl bg-raised p-2">
                <div className="flex items-center justify-between p-2">
                  <p className="font-extrabold">A continuación</p>
                  <button type="button" onClick={() => player.setExpanded(true, "queue")} className="text-xs font-bold text-muted hover:text-ink hover:underline">
                    Ver la cola
                  </button>
                </div>
                <TrackList queued tracks={next} onPlay={(i) => player.jumpTo(index + 1 + i)} />
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
