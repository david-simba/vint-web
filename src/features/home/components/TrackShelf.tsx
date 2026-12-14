"use client";

import { TrackCard } from "@/shared/components/cards/TrackCard";
import { Shelf } from "@/shared/components/ui/Shelf";
import { player } from "@/shared/store/player";
import type { Track } from "@/shared/types";

export function TrackShelf({ tracks }: { tracks: Track[] }) {
  return (
    <Shelf>
      {tracks.map((track, i) => (
        <TrackCard key={track.id} track={track} onPlay={() => player.play(tracks, i)} />
      ))}
    </Shelf>
  );
}
