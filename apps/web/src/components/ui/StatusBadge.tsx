import type { FreshnessLabel } from "../../lib/contracts.js";
import { formatFreshness } from "../../lib/format.js";

const badgeClassNames: Record<FreshnessLabel, string> = {
  fresh: "bg-[rgba(116,151,135,0.16)] text-[rgb(59,87,76)] ring-[rgba(116,151,135,0.22)]",
  recent: "bg-[rgba(132,144,168,0.18)] text-[rgb(70,82,102)] ring-[rgba(132,144,168,0.24)]",
  stale: "bg-[rgba(93,107,122,0.15)] text-[rgb(78,89,102)] ring-[rgba(93,107,122,0.18)]",
};

type StatusBadgeProps = {
  value: FreshnessLabel;
};

export const StatusBadge = ({ value }: StatusBadgeProps) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${badgeClassNames[value]}`}>
    {formatFreshness(value)}
  </span>
);
