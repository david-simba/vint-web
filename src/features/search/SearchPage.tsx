"use client";

import { useQuery } from "@tanstack/react-query";
import { searchQuery, type SearchTab } from "./queries";
import { useRouter, useSearchParams } from "next/navigation";
import { player } from "@/shared/store/player";
import { Moods } from "@/shared/components/Moods";
import { SearchBox } from "@/shared/components/SearchBox";
import { AlbumCard, ArtistCard } from "@/shared/components/cards/Card";
import { Grid } from "@/shared/components/cards/Grid";
import { TrackList } from "@/shared/components/tracks/TrackList";
import { Section, Title } from "@/shared/components/ui/Heading";
import { Loading } from "@/shared/components/ui/Loading";
import { Empty, ErrorState } from "@/shared/components/ui/States";
import { Tabs } from "@/shared/components/ui/Tabs";

export function SearchPage() {
  const params = useSearchParams();
  const router = useRouter();
  const query = params.get("q") ?? "";
  const tab = (params.get("tab") ?? "songs") as SearchTab;
  const setTab = (t: SearchTab) => {
    const next = new URLSearchParams(params);
    if (t === "songs") next.delete("tab");
    else next.set("tab", t);
    router.replace(`/search?${next}`, { scroll: false });
  };

  return (
    <>
      <Title>Buscar</Title>
      <SearchBox className="mb-4 lg:hidden" />
      <Tabs tabs={[["songs", "Canciones"], ["artists", "Artistas"], ["albums", "Álbumes"]]} value={tab} onChange={setTab} />
      {query ? <Results query={query} tab={tab} /> : <Explore />}
    </>
  );
}

function Results({ query, tab }: { query: string; tab: SearchTab }) {
  const { data, error, isPending, refetch } = useQuery(searchQuery(tab, query));

  if (isPending) return <Loading />;
  if (error) return <ErrorState error={error} retry={refetch} />;
  if (!data?.items.length) return <Empty>No encontré nada para «{query}».</Empty>;

  // Los demás resultados no entran en la cola: después de la elegida suenan sus relacionadas.
  if (data.tab === "songs") return <TrackList tracks={[...data.items]} onPlay={(i) => player.play([data.items[i]])} />;
  return (
    <Grid>
      {data.tab === "artists"
        ? data.items.map((a) => <ArtistCard key={a.id} artist={a} />)
        : data.items.map((a) => <AlbumCard key={a.id} album={a} />)}
    </Grid>
  );
}

function Explore() {
  return (
    <Section title="Explora por ánimo">
      <Moods />
    </Section>
  );
}
