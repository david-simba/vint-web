import { queryOptions } from "@tanstack/react-query";
import { api } from "./endpoints";

// Consultas que usan varias funcionalidades; las demás viven en su feature.
export const exploreQuery = queryOptions({
  queryKey: ["explore"],
  queryFn: ({ signal }) => api.explore(signal),
});

export const queueQuery = (videoId: string) =>
  queryOptions({
    queryKey: ["queue", videoId],
    queryFn: ({ signal }) => api.queue(videoId, signal),
  });
