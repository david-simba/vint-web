"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { artistQuery, artistSongsQuery, discographyQuery } from "./queries";
import { Check, Plus, Radio, Shuffle } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ShareButton } from "@/shared/components/ShareButton";
import { CollectionHeader } from "@/shared/components/CollectionHeader";
import { AlbumCard } from "@/shared/components/cards/Card";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { Button } from "@/shared/components/ui/Button";
import { Section } from "@/shared/components/ui/Heading";
import { Loading } from "@/shared/components/ui/Loading";
import { Shelf } from "@/shared/components/ui/Shelf";
import { ErrorState } from "@/shared/components/ui/States";
import { api } from "@/shared/api/endpoints";
import { library, useLibrary } from "@/shared/store/library";
import { player } from "@/shared/store/player";
import type { Track } from "@/shared/types";

export function ArtistPage() {
  const { id } = useParams<{ id: string }>();
  return <ArtistView key={id} id={id} />;
}

function ArtistView({ id }: { id: string }) {
  const detail = useQuery(artistQuery(id));
  const discography = useQuery(discographyQuery(id));
  const [showAll, setShowAll] = useState(false);
  const all = useQuery({ ...artistSongsQuery(id), enabled: showAll });
  const play = useMutation({
    mutationFn: (source: () => Promise<{ tracks: Track[] }>) => source(),
    onSuccess: ({ tracks }) => player.play(tracks, 0, false),
  });
  const saved = useLibrary((s) => s.artists.some((a) => a.id === id));

  if (detail.isPending) return <Loading />;
  if (detail.error || !detail.data) return <ErrorState error={detail.error} retry={detail.refetch} />;
  const { artist, topTracks, albums } = detail.data;

  return (
    <>
      <CollectionHeader image={artist.thumbnailUrl} title={artist.name} tracks={topTracks} round>
        <Button aria-pressed={saved} onClick={() => library.toggleArtist(artist)}>
          {saved ? <Check className="size-4" /> : <Plus className="size-4" />} {saved ? "Guardado" : "Guardar"}
        </Button>
        <Button disabled={play.isPending} onClick={() => play.mutate(() => api.artistMix(id, artist.name))}>
          <Shuffle className="size-4" /> Mix
        </Button>
        <Button disabled={play.isPending} onClick={() => play.mutate(() => api.artistRadio(id))}>
          <Radio className="size-4" /> Radio
        </Button>
        <ShareButton path={`/artist/${id}`} />
      </CollectionHeader>
      {artist.subtitle && <p className="line-clamp-3 text-sm text-muted">{artist.subtitle}</p>}

      <Section title="Canciones">
        <TrackList tracks={all.data?.tracks ?? topTracks} />
        {!all.data && (
          <Button className="mt-2" disabled={all.isFetching} onClick={() => (showAll ? void all.refetch() : setShowAll(true))}>
            {all.isFetching ? "Cargando…" : "Ver todas"}
          </Button>
        )}
      </Section>

      {discography.isPending && <Loading />}
      {[
        ["Álbumes", discography.data?.albums ?? albums],
        ["Singles", discography.data?.singles ?? []],
        ["EPs", discography.data?.eps ?? []],
      ].map(([title, list]) => {
        const items = list as typeof albums;
        return (
          items.length > 0 && (
            <Section key={title as string} title={title as string}>
              <Shelf>
                {items.map((a) => (
                  <AlbumCard key={a.id} album={a} />
                ))}
              </Shelf>
            </Section>
          )
        );
      })}
    </>
  );
}
