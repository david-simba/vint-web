import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";

export const playlistQuery = (id: string) =>
  queryOptions({
    queryKey: ["playlist", id],
    queryFn: ({ signal }) => api.playlist(id, signal),
  });
