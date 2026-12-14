"use client";

import { useMutation } from "@tanstack/react-query";
import { Play } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { api } from "@/shared/api/endpoints";
import { player } from "@/shared/store/player";
import type { ArtistInput } from "@/shared/types";

export function MiniMix({ artists }: { artists: ArtistInput[] }) {
  const mix = useMutation({
    mutationFn: () => api.quickMix(artists),
    onSuccess: ({ tracks }) => player.play(tracks, 0, false),
  });
  return (
    <Button primary disabled={mix.isPending} onClick={() => mix.mutate()}>
      <Play className="size-4 fill-current" /> {mix.isPending ? "Preparando…" : "Reproducir mini mix"}
    </Button>
  );
}
