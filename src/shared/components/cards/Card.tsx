import { Play } from "lucide-react";
import Link from "next/link";
import { Cover } from "@/shared/components/ui/Cover";
import type { Album, Artist, PlaylistSummary } from "@/shared/types";

export function Card({
  href,
  image,
  title,
  subtitle,
  round,
}: {
  href: string;
  image: string | null;
  title: string;
  subtitle?: string | null;
  round?: boolean;
}) {
  return (
    <Link href={href} className="group block w-40 min-w-0 shrink-0 [.grid_&]:w-auto">
      <span className="relative block">
        <Cover src={image} round={round} className="aspect-square w-full" />
        <span
          aria-hidden
          className="absolute right-2 bottom-2 grid size-10 translate-y-1 place-items-center rounded-full bg-ink text-page opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Play className="size-4 fill-current" />
        </span>
      </span>
      <span className={`mt-2.5 block truncate text-sm font-bold ${round ? "text-center" : ""}`}>{title}</span>
      {subtitle && <span className="block truncate text-xs text-muted">{subtitle}</span>}
    </Link>
  );
}

export const AlbumCard = ({ album }: { album: Album }) => (
  <Card href={`/album/${album.id}`} image={album.thumbnailUrl} title={album.title} subtitle={album.year} />
);

export const ArtistCard = ({ artist }: { artist: Artist }) => (
  <Card href={`/artist/${artist.id}`} image={artist.thumbnailUrl} title={artist.name} round />
);

export const PlaylistCard = ({ playlist }: { playlist: PlaylistSummary }) => (
  <Card href={`/playlist/${playlist.id}`} image={playlist.thumbnailUrl} title={playlist.title} subtitle={playlist.subtitle} />
);
