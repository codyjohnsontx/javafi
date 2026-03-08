import { useQuery } from "@tanstack/react-query";

import { api, type ListShopsParams } from "../lib/api.js";

export const useShops = (params: ListShopsParams) =>
  useQuery({
    queryKey: ["shops", params],
    queryFn: () => api.getShops(params),
  });
