"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { Cover } from "@/shared/components/ui/Cover";
import { useLibrary } from "@/shared/store/library";

/** Accesos directos a lo tuyo: favoritos, playlists y álbumes guardados. */
export function QuickPicks() {
  const favorites = useLibrary((s) => s.favorites.length);
  const playlists = useLibrary((s) => s.playlists);
  const albums = useLibrary((s) => s.albums);
  const artists = useLibrary((s) => s.artists);
  const picks = [
    ...(favorites ? [{ href: "/library/favorites", title: "Favoritos", image: null, heart: true }] : []),
    ...playlists.map((p) => ({ href: `/library/${p.id}`, title: p.name, image: p.tracks[0]?.albumImageUrl ?? null, heart: false })),
    ...albums.map((a) => ({ href: `/album/${a.id}`, title: a.title, image: a.thumbnailUrl, heart: false })),
    ...artists.map((a) => ({ href: `/artist/${a.id}`, title: a.name, image: a.thumbnailUrl, heart: false })),
  ].slice(0, 8);
  if (!picks.length) return null;

  return (
    <div className="mb-6 grid grid-cols-2 gap-2 @3xl:grid-cols-4">
      {picks.map((p) => (
        <Link key={p.href} href={p.href} className="flex h-14 items-center gap-3 overflow-hidden rounded-lg bg-ink/8 pr-2 hover:bg-ink/15">
          {p.heart ? (
            <span className="grid size-14 shrink-0 place-items-center bg-linear-to-br from-accent to-sun text-page">
              <Heart className="size-5 fill-current" />
            </span>
          ) : (
            <Cover src={p.image} className="size-14 shrink-0 rounded-none!" />
          )}
          <span className="line-clamp-2 text-sm font-bold break-words">{p.title}</span>
        </Link>
      ))}
    </div>
  );
}
