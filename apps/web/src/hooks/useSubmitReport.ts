import { useMutation, useQueryClient } from "@tanstack/react-query";

import { api } from "../lib/api.js";
import type { CreateSpeedReportInput } from "../lib/contracts.js";

export const useSubmitReport = (slug?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateSpeedReportInput) => {
      if (!slug) {
        throw new Error("Shop slug is required to submit a report.");
      }

      return api.submitReport(slug, input);
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["shop", slug] }),
        queryClient.invalidateQueries({ queryKey: ["shops"] }),
      ]);
    },
  });
};
