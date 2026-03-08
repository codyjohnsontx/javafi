import { useQuery } from "@tanstack/react-query";

import { api } from "../lib/api.js";

export const useShop = (slug?: string) =>
  useQuery({
    queryKey: ["shop", slug],
    queryFn: () => api.getShop(slug ?? ""),
    enabled: Boolean(slug),
  });
