"use client";

import { useQuery } from "@tanstack/react-query";
import { artistMixQuery, playlistQuery } from "./queries";
import { Plus } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { CollectionHeader } from "@/shared/components/CollectionHeader";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { Button } from "@/shared/components/ui/Button";
import { Loading } from "@/shared/components/ui/Loading";
import { ErrorState } from "@/shared/components/ui/States";
import { safeCover } from "@/shared/lib/safeCover";
import { library } from "@/shared/store/library";

export function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const params = useSearchParams();
  const artist = params.get("artist");
  const name = params.get("name");
  const mix = artist && name ? artistMixQuery(artist, name) : null;
  const { data: found, error, isPending, refetch } = useQuery(mix ?? playlistQuery(id));
  // El título y la portada son los de la tarjeta.
  const data = found && mix ? { ...found, title: `This is ${name}`, thumbnailUrl: safeCover(params.get("img")) ?? found.thumbnailUrl } : found;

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
