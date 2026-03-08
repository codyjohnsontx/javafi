import type { FreshnessLabel } from "../../../../packages/shared/src/shop.js";

const THREE_DAYS_IN_MS = 3 * 24 * 60 * 60 * 1000;
const FOURTEEN_DAYS_IN_MS = 14 * 24 * 60 * 60 * 1000;

export const getFreshnessLabel = (lastReportedAt: Date | null): FreshnessLabel => {
  if (!lastReportedAt) {
    return "stale";
  }

  const ageInMs = Date.now() - lastReportedAt.getTime();

  if (ageInMs <= THREE_DAYS_IN_MS) {
    return "fresh";
  }

  if (ageInMs <= FOURTEEN_DAYS_IN_MS) {
    return "recent";
  }

  return "stale";
};
