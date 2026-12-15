"use client";

import { Download, Heart, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createPlaylist } from "@/shared/lib/promptPlaylist";
import { useLibrary } from "@/shared/store/library";
import { Cover } from "@/shared/components/ui/Cover";
import { SupportCreator } from "@/shared/components/SupportCreator";

type Filter = "all" | "playlists" | "albums" | "artists";

const filters: [Filter, string][] = [
  ["playlists", "Playlists"],
  ["albums", "Álbumes"],
  ["artists", "Artistas"],
];

/** La biblioteca siempre a mano. Entre lg y xl se queda solo en portadas. */
export function LibraryPanel({ className = "" }: { className?: string }) {
  const playlists = useLibrary((s) => s.playlists);
  const albums = useLibrary((s) => s.albums);
  const artists = useLibrary((s) => s.artists);
  const favorites = useLibrary((s) => s.favorites.length);
  const path = usePathname();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const show = (f: Filter) => filter === "all" || filter === f;

  const rows = [
    ...(show("playlists")
      ? playlists.map((p) => ({ href: `/library/${p.id}`, title: p.name, subtitle: `Playlist, ${p.tracks.length} canciones`, image: p.tracks[0]?.albumImageUrl ?? null, round: false }))
      : []),
    ...(show("albums")
      ? albums.map((a) => ({ href: `/album/${a.id}`, title: a.title, subtitle: "Álbum", image: a.thumbnailUrl, round: false }))
      : []),
    ...(show("artists")
      ? artists.map((a) => ({ href: `/artist/${a.id}`, title: a.name, subtitle: "Artista", image: a.thumbnailUrl, round: true }))
      : []),
  ];

  const row = (active: boolean) =>
    `flex items-center justify-center gap-3 rounded-lg p-2 xl:justify-start ${active ? "bg-raised" : "hover:bg-ink/5"}`;

  return (
    <aside aria-label="Tu biblioteca" className={`flex-col overflow-hidden rounded-xl bg-surface ${className}`}>
      <div className="flex items-center justify-center gap-2 p-3 xl:justify-between xl:px-4">
        <Link href="/library" className="hidden text-lg font-extrabold tracking-tight hover:underline xl:block">
          Tu biblioteca
        </Link>
        <button
          type="button"
          onClick={() => {
            const id = createPlaylist();
            if (id) router.push(`/library/${id}`);
          }}
          aria-label="Crear playlist"
          className="inline-flex items-center gap-1.5 rounded-full bg-raised p-2.5 text-sm font-bold hover:bg-ink/20 xl:px-4 xl:py-2"
        >
          <Plus className="size-4" /> <span className="hidden xl:inline">Crear</span>
        </button>
      </div>

      <div className="no-scrollbar hidden gap-2 overflow-x-auto px-4 pb-2 xl:flex">
        {filters.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(filter === id ? "all" : id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${filter === id ? "bg-ink text-page" : "bg-raised hover:bg-ink/20"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="min-h-0 flex-1 overflow-y-auto p-2">
        {show("playlists") && (
          <li>
            <Link href="/library/favorites" title="Favoritos" className={row(path === "/library/favorites")}>
              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-linear-to-br from-accent to-sun text-page">
                <Heart className="size-5 fill-current" />
              </span>
              <span className="hidden min-w-0 xl:block">
                <span className="block truncate font-bold">Favoritos</span>
                <span className="block truncate text-xs text-muted">{favorites} canciones</span>
              </span>
            </Link>
          </li>
        )}
        {rows.map((r) => (
          <li key={r.href}>
            <Link href={r.href} title={r.title} className={row(path === r.href)}>
              <Cover src={r.image} round={r.round} className="size-12 shrink-0" />
              <span className="hidden min-w-0 xl:block">
                <span className="block truncate font-bold">{r.title}</span>
                <span className="block truncate text-xs text-muted">{r.subtitle}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link href="/import" title="Importar playlist" className="m-3 flex items-center justify-center gap-2 rounded-full bg-raised p-2.5 text-sm font-bold hover:bg-ink/20">
        <Download className="size-4" /> <span className="hidden xl:inline">Importar playlist</span>
      </Link>
      <SupportCreator compact className="mx-3 mb-3" />
    </aside>
  );
}
