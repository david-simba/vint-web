"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { CollectionHeader } from "@/shared/components/CollectionHeader";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { Button } from "@/shared/components/ui/Button";
import { Loading } from "@/shared/components/ui/Loading";
import { Empty } from "@/shared/components/ui/States";
import { library, useLibrary } from "@/shared/store/library";

export function LocalPlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const lib = useLibrary();
  const favorites = id === "favorites";
  const playlist = favorites ? { id, name: "Favoritos", tracks: lib.favorites } : lib.playlists.find((p) => p.id === id);

  if (!lib.hydrated) return <Loading />;
  if (!playlist) return <Empty>Esta playlist no está en este navegador.</Empty>;

  const rename = () => {
    const name = window.prompt("Nuevo nombre", playlist.name)?.trim();
    if (name) library.renamePlaylist(id, name.slice(0, 80));
  };
  const remove = () => {
    if (!window.confirm(`¿Borrar «${playlist.name}»?`)) return;
    router.replace("/library");
    library.deletePlaylist(id);
  };

  return (
    <>
      <CollectionHeader image={playlist.tracks[0]?.albumImageUrl ?? null} title={playlist.name} subtitle={`${playlist.tracks.length} canciones`} tracks={playlist.tracks}>
        {!favorites && (
          <>
            <Button onClick={rename}>
              <Pencil className="size-4" /> Renombrar
            </Button>
            <Button onClick={remove}>
              <Trash2 className="size-4" /> Borrar
            </Button>
          </>
        )}
      </CollectionHeader>
      {playlist.tracks.length ? (
        <TrackList tracks={playlist.tracks} playlistId={favorites ? undefined : id} />
      ) : (
        <Empty>Aún no hay canciones en esta playlist.</Empty>
      )}
    </>
  );
}
