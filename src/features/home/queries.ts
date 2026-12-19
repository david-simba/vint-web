import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";
import type { ArtistInput } from "@/shared/types";

const ids = (artists: ArtistInput[]) => artists.map((a) => a.id);

export const homeSongsQuery = (artists: ArtistInput[]) =>
  queryOptions({
    queryKey: ["home", "songs", ids(artists)],
    queryFn: ({ signal }) => api.home(artists, signal),
  });

export const homePlaylistsQuery = (artists: ArtistInput[]) =>
  queryOptions({
    queryKey: ["home", "playlists", ids(artists)],
    queryFn: ({ signal }) => api.homePlaylists(artists, signal),
    select: ({ sections }) => ({
      sections: sections
        // "Descubre" ya cierra el inicio con canciones: aquí se repetiría.
        .filter((s) => s.title !== "Descubre")
        // El backend repite playlists que comparten varios artistas.
        .map((s) => ({ ...s, playlists: [...new Map(s.playlists.map((p) => [p.id, p])).values()] })),
    }),
  });
