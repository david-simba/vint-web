"use client";

import { useQuery } from "@tanstack/react-query";
import { MixCard } from "@/shared/components/cards/MixCard";
import { Section } from "@/shared/components/ui/Heading";
import { Loading } from "@/shared/components/ui/Loading";
import { Shelf } from "@/shared/components/ui/Shelf";
import { ErrorState } from "@/shared/components/ui/States";
import type { ArtistInput } from "@/shared/types";
import { homePlaylistsQuery, homeSongsQuery } from "../queries";
import { TrackShelf } from "./TrackShelf";

export function ForYou({ artists }: { artists: ArtistInput[] }) {
  const songs = useQuery(homeSongsQuery(artists));
  const playlists = useQuery(homePlaylistsQuery(artists));

  return (
    <>
      {playlists.data?.sections.map((s) => (
        <Section key={s.title} title={s.title}>
          <Shelf>
            {s.playlists.map((p, i) => (
              <MixCard key={p.id} playlist={p} index={i} />
            ))}
          </Shelf>
        </Section>
      ))}
      {songs.isPending && <Loading />}
      {songs.error && <ErrorState error={songs.error} retry={songs.refetch} />}
      {songs.data?.sections.map((s) => (
        <Section key={s.title} title={s.title}>
          <TrackShelf tracks={s.tracks.slice(0, 12)} />
        </Section>
      ))}
    </>
  );
}
