"use client";

import { Heart } from "lucide-react";
import { IconButton } from "@/shared/components/ui/IconButton";
import { library, useLibrary } from "@/shared/store/library";
import type { Track } from "@/shared/types";

export function FavoriteButton({ track }: { track: Track }) {
  const liked = useLibrary((s) => s.favorites.some((t) => t.id === track.id));
  return (
    <IconButton
      label={liked ? "Quitar de favoritos" : "Añadir a favoritos"}
      aria-pressed={liked}
      onClick={() => library.toggleFavorite(track)}
    >
      <Heart className={`size-5 ${liked ? "fill-accent text-accent" : "text-muted"}`} />
    </IconButton>
  );
}
