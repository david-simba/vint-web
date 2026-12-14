"use client";

import { Play, Shuffle } from "lucide-react";
import { useCoverColor } from "@/shared/lib/coverColor";
import { player, usePlayer } from "@/shared/store/player";
import type { Track } from "@/shared/types";
import { Button } from "@/shared/components/ui/Button";
import { Cover } from "@/shared/components/ui/Cover";

export function CollectionHeader({
  image,
  title,
  subtitle,
  tracks,
  round,
  children,
}: {
  image: string | null;
  title: string;
  subtitle?: React.ReactNode;
  tracks: Track[];
  round?: boolean;
  children?: React.ReactNode;
}) {
  const tint = useCoverColor(image);
  const spinning = usePlayer((s) => s.playing && tracks.some((t) => t.id === s.queue[s.index]?.id));

  return (
    <header
      style={{ "--tint": tint } as React.CSSProperties}
      className="relative -mx-4 -mt-6 mb-6 flex flex-col items-center gap-6 bg-linear-to-b from-(--tint)/70 to-transparent px-4 pt-10 pb-4 text-center lg:-mx-6 lg:px-6 @xl:flex-row @xl:items-end @xl:text-left"
    >
      <div className={`relative size-48 shrink-0 ${round ? "" : "mr-14"}`}>
        {!round && (
          <span aria-hidden className={`vinyl absolute top-2 left-18 size-44 rounded-full ${spinning ? "animate-disc" : ""}`} />
        )}
        <Cover src={image} round={round} className="relative size-full shadow-2xl" />
      </div>
      <div className="min-w-0">
        <h1 className="text-4xl leading-none break-words @3xl:text-6xl">{title}</h1>
        {subtitle && <p className="mt-2 font-semibold text-ink/70">{subtitle}</p>}
        <div className="mt-4 flex flex-wrap justify-center gap-2 @xl:justify-start">
          <Button primary disabled={!tracks.length} onClick={() => player.play(tracks, 0, false)}>
            <Play className="size-4 fill-current" /> Reproducir
          </Button>
          <Button disabled={!tracks.length} onClick={() => player.play(tracks, Math.floor(Math.random() * tracks.length), true)}>
            <Shuffle className="size-4" /> Aleatorio
          </Button>
          {children}
        </div>
      </div>
    </header>
  );
}
