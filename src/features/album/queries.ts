import { queryOptions } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";

export const albumQuery = (id: string) =>
  queryOptions({
    queryKey: ["album", id],
    queryFn: ({ signal }) => api.album(id, signal),
  });
