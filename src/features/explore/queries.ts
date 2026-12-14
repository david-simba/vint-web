import { queryOptions, skipToken } from "@tanstack/react-query";
import { api } from "@/shared/api/endpoints";

export const categoryQuery = (id: string | null) =>
  queryOptions({
    queryKey: ["category", id],
    queryFn: id ? ({ signal }) => api.category(id, signal) : skipToken,
  });
