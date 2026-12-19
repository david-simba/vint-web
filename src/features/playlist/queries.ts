import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";
import type { PlaylistDetail } from "@/shared/types";

/** Lo mismo que abre la app de Android en una tarjeta "This is". */
export const artistMixQuery = (artistId: string, name: string) =>
  queryOptions<PlaylistDetail>({
    queryKey: ["artist-mix", artistId],
    queryFn: async () => ({ title: `This is ${name}`, thumbnailUrl: null, ...(await api.artistMix(artistId, name)) }),
  });

export const playlistQuery = (id: string) =>
  queryOptions<PlaylistDetail>({
    queryKey: ["playlist", id],
    queryFn: ({ signal }) => api.playlist(id, signal),
  });
