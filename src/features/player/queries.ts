import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";
import type { Track } from "@/shared/types";

export const lyricsQuery = (track: Track) =>
  queryOptions({
    queryKey: ["lyrics", track.id],
    queryFn: ({ signal }) => api.lyrics(track.title, track.artist, signal),
    staleTime: Infinity,
  });
