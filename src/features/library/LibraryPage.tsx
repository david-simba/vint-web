"use client";

import { Download, Heart, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlbumCard, ArtistCard, Card } from "@/shared/components/cards/Card";
import { Grid } from "@/shared/components/cards/Grid";
import { Button } from "@/shared/components/ui/Button";
import { Title } from "@/shared/components/ui/Heading";
import { Empty } from "@/shared/components/ui/States";
import { Tabs } from "@/shared/components/ui/Tabs";
import { createPlaylist } from "@/shared/lib/promptPlaylist";
import { useLibrary } from "@/shared/store/library";

type Tab = "playlists" | "albums" | "artists";

export function LibraryPage() {
  const lib = useLibrary();
  const router = useRouter();
  // La pestaña va en la URL para poder enlazarla desde el perfil.
  const param = useSearchParams().get("tab");
  const tab: Tab = param === "albums" || param === "artists" ? param : "playlists";
  const setTab = (next: Tab) => window.history.replaceState(null, "", `/library?tab=${next}`);

  const create = () => {
    const id = createPlaylist();
    if (id) router.push(`/library/${id}`);
  };

  return (
    <>
      <Title>Biblioteca</Title>
      <Tabs tabs={[["playlists", "Playlists"], ["albums", "Álbumes"], ["artists", "Artistas"]]} value={tab} onChange={setTab} />

      {tab === "playlists" && (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            <Button onClick={create}>
              <Plus className="size-4" /> Nueva playlist
            </Button>
            <Link href="/import" className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold hover:bg-raised">
              <Download className="size-4" /> Importar
            </Link>
          </div>
          <Link href="/library/favorites" className="mb-6 flex items-center gap-4 rounded-2xl bg-accent p-4 text-ink hover:brightness-110">
            <span className="grid size-14 place-items-center rounded-xl bg-page text-accent">
              <Heart className="fill-current" />
            </span>
            <span>
              <span className="block text-2xl font-extrabold tracking-tight">Favoritos</span>
              <span className="text-sm font-bold">{lib.favorites.length} canciones</span>
            </span>
          </Link>
          <Grid>
            {lib.playlists.map((p) => (
              <Card key={p.id} href={`/library/${p.id}`} image={p.tracks[0]?.albumImageUrl ?? null} title={p.name} subtitle={`${p.tracks.length} canciones`} />
            ))}
          </Grid>
        </>
      )}

      {tab === "albums" &&
        (lib.albums.length ? (
          <Grid>
            {lib.albums.map((a) => (
              <AlbumCard key={a.id} album={a} />
            ))}
          </Grid>
        ) : (
          <Empty>Guarda un álbum y aparecerá aquí.</Empty>
        ))}

      {tab === "artists" &&
        (lib.artists.length ? (
          <Grid>
            {lib.artists.map((a) => (
              <ArtistCard key={a.id} artist={a} />
            ))}
          </Grid>
        ) : (
          <Empty>Guarda un artista y aparecerá aquí.</Empty>
        ))}
    </>
  );
}
