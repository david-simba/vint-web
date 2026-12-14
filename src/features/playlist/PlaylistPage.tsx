"use client";

import { useQuery } from "@tanstack/react-query";
import { playlistQuery } from "./queries";
import { Plus } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { CollectionHeader } from "@/shared/components/CollectionHeader";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { Button } from "@/shared/components/ui/Button";
import { Loading } from "@/shared/components/ui/Loading";
import { ErrorState } from "@/shared/components/ui/States";
import { library } from "@/shared/store/library";

export function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, error, isPending, refetch } = useQuery(playlistQuery(id));

  if (isPending) return <Loading />;
  if (error || !data) return <ErrorState error={error} retry={refetch} />;

  return (
    <>
      <CollectionHeader image={data.thumbnailUrl} title={data.title} subtitle={`${data.tracks.length} canciones`} tracks={data.tracks}>
        <Button onClick={() => router.push(`/library/${library.createPlaylist(data.title, data.tracks)}`)}>
          <Plus className="size-4" /> Guardar copia
        </Button>
      </CollectionHeader>
      <TrackList tracks={data.tracks} />
    </>
  );
}
