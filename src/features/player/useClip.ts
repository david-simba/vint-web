import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { api } from "@/shared/api/endpoints";
import type { Track } from "@/shared/types";

/** Cuánto tiene que sonar una canción antes de buscarle videoclip: saltar rápido no pide nada. */
const SETTLE_MS = 1500;

/** videoId del videoclip oficial de la canción, o nada. */
export function useClip(track: Track) {
  const [settled, setSettled] = useState<string>();

  useEffect(() => {
    const timer = setTimeout(() => setSettled(track.id), SETTLE_MS);
    return () => clearTimeout(timer);
  }, [track.id]);

  const { data } = useQuery({
    queryKey: ["clip", track.id],
    queryFn: ({ signal }) => api.video(track.title, track.artist, signal),
    enabled: settled === track.id,
    staleTime: Infinity,
    retry: false,
  });
  return data?.videoId ?? null;
}
