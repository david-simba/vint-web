"use client";

import { useQuery } from "@tanstack/react-query";
import { albumQuery } from "./queries";
import { Check, Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { ShareButton } from "@/shared/components/ShareButton";
import { CollectionHeader } from "@/shared/components/CollectionHeader";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { Button } from "@/shared/components/ui/Button";
import { Loading } from "@/shared/components/ui/Loading";
import { ErrorState } from "@/shared/components/ui/States";
import { library, useLibrary } from "@/shared/store/library";

export function AlbumPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error, isPending, refetch } = useQuery(albumQuery(id));
  const saved = useLibrary((s) => s.albums.some((a) => a.id === id));

  if (isPending) return <Loading />;
  if (error || !data) return <ErrorState error={error} retry={refetch} />;

  // El backend puede dejar las canciones sin portada: heredan la del álbum.
  const tracks = data.tracks.map((t) => ({ ...t, albumImageUrl: t.albumImageUrl ?? data.thumbnailUrl }));

  return (
    <>
      <CollectionHeader image={data.thumbnailUrl} title={data.title} subtitle={[data.artist, data.year].filter(Boolean).join(" • ")} tracks={tracks}>
        <Button
          aria-pressed={saved}
          onClick={() => library.toggleAlbum({ id, title: data.title, thumbnailUrl: data.thumbnailUrl, year: data.year })}
        >
          {saved ? <Check className="size-4" /> : <Plus className="size-4" />} {saved ? "Guardado" : "Guardar"}
        </Button>
        <ShareButton path={`/album/${id}`} />
      </CollectionHeader>
      <TrackList tracks={tracks} />
    </>
  );
}
