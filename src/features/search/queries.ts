import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";

export type SearchTab = "songs" | "artists" | "albums";

export const searchQuery = (tab: SearchTab, query: string) =>
  queryOptions({
    queryKey: ["search", tab, query],
    queryFn: async ({ signal }) => {
      if (tab === "artists") return { tab, items: (await api.searchArtists(query, signal)).results } as const;
      if (tab === "albums") return { tab, items: (await api.searchAlbums(query, signal)).results } as const;
      return { tab: "songs", items: (await api.searchSongs(query, 20, signal)).results } as const;
    },
  });
