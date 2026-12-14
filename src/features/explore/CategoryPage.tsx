"use client";

import { useQuery } from "@tanstack/react-query";
import { categoryQuery } from "./queries";
import { useSearchParams } from "next/navigation";
import { PlaylistCard } from "@/shared/components/cards/Card";
import { Grid } from "@/shared/components/cards/Grid";
import { Title } from "@/shared/components/ui/Heading";
import { Loading } from "@/shared/components/ui/Loading";
import { Empty, ErrorState } from "@/shared/components/ui/States";

export function CategoryPage() {
  const id = useSearchParams().get("id");
  const { data, error, isPending, refetch } = useQuery(categoryQuery(id));

  if (!id) return <Empty>Elige una categoría desde Buscar.</Empty>;
  if (isPending) return <Loading />;
  if (error || !data) return <ErrorState error={error} retry={refetch} />;
  return (
    <>
      <Title>{data.title}</Title>
      <Grid>
        {data.playlists.map((p) => (
          <PlaylistCard key={p.id} playlist={p} />
        ))}
      </Grid>
    </>
  );
}
