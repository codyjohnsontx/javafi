import type { FreshnessLabel } from "../../lib/contracts.js";
import { formatFreshness } from "../../lib/format.js";

const badgeClassNames: Record<FreshnessLabel, string> = {
  fresh: "bg-emerald-100 text-emerald-900 ring-emerald-200",
  recent: "bg-amber-100 text-amber-900 ring-amber-200",
  stale: "bg-slate-200 text-slate-700 ring-slate-300",
};

type StatusBadgeProps = {
  value: FreshnessLabel;
};

export const StatusBadge = ({ value }: StatusBadgeProps) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${badgeClassNames[value]}`}>
    {formatFreshness(value)}
  </span>
);
