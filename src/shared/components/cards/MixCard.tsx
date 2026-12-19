import Link from "next/link";
import { Cover } from "@/shared/components/ui/Cover";
import type { PlaylistSummary } from "@/shared/types";

// Tonos claros de la paleta de la app, para que el texto negro se lea.
const BANDS = ["bg-[#ffb86b]", "bg-[#9db8ff]", "bg-[#7fe0d4]", "bg-[#ff9a9e]", "bg-[#f7d94c]", "bg-[#bfe57a]"];

/** Portada a sangre con una franja de color con el nombre. */
export function MixCard({ playlist, index }: { playlist: PlaylistSummary & { artistId?: string; artistName?: string }; index: number }) {
  const band = BANDS[index % BANDS.length];
  const title = playlist.artistName ? `This is ${playlist.artistName}` : playlist.title;
  // Como en la app: la tarjeta de un artista abre sus canciones del catálogo, no la playlist de YouTube con videos.
  const { artistId, artistName, thumbnailUrl } = playlist;
  const mix = artistId && artistName ? `?${new URLSearchParams({ artist: artistId, name: artistName, img: thumbnailUrl ?? "" })}` : "";
  return (
    <Link href={`/playlist/${playlist.id}${mix}`} className="group block w-48 shrink-0">
      <span className="relative block aspect-square overflow-hidden rounded-lg">
        <Cover src={playlist.thumbnailUrl} className="size-full rounded-none! transition-transform duration-300 group-hover:scale-105" />
        <span className="absolute inset-x-0 bottom-3 flex items-stretch gap-1">
          <span aria-hidden className={`w-1.5 ${band}`} />
          <span className={`min-w-0 flex-1 px-2 py-1 ${band}`}>
            <span className="line-clamp-2 text-base leading-tight font-extrabold tracking-tight break-words text-page">{title}</span>
          </span>
        </span>
      </span>
      {!playlist.artistName && <span className="mt-2 block truncate text-xs text-muted">{playlist.subtitle}</span>}
    </Link>
  );
}
