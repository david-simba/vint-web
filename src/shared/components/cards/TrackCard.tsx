import { Play } from "lucide-react";
import { Cover } from "@/shared/components/ui/Cover";
import type { Track } from "@/shared/types";

export function TrackCard({ track, onPlay }: { track: Track; onPlay: () => void }) {
  return (
    <button type="button" onClick={onPlay} className="group block w-40 shrink-0 text-left">
      <span className="relative block">
        <Cover src={track.albumImageUrl} className="aspect-square w-full" />
        <span
          aria-hidden
          className="absolute right-2 bottom-2 grid size-11 translate-y-1 place-items-center rounded-full bg-linear-to-br from-accent to-sun text-page opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Play className="size-5 fill-current" />
        </span>
      </span>
      <span className="mt-2.5 block truncate text-sm font-bold">{track.title}</span>
      <span className="block truncate text-xs text-muted">{track.artist}</span>
    </button>
  );
}
