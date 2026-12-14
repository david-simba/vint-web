import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";

export const artistQuery = (id: string) =>
  queryOptions({
    queryKey: ["artist", id],
    queryFn: ({ signal }) => api.artist(id, signal),
  });

export const discographyQuery = (id: string) =>
  queryOptions({
    queryKey: ["artist", id, "discography"],
    queryFn: ({ signal }) => api.discography(id, signal),
  });

export const artistSongsQuery = (id: string) =>
  queryOptions({
    queryKey: ["artist", id, "songs"],
    queryFn: ({ signal }) => api.artistSongs(id, signal),
  });
