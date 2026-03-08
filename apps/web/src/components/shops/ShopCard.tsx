import { Link } from "react-router-dom";

import type { ShopSummary } from "../../lib/contracts.js";
import { formatMbps, formatPing, formatRelativeTime, formatReportCount } from "../../lib/format.js";
import { StatusBadge } from "../ui/StatusBadge.js";

type ShopCardProps = {
  shop: ShopSummary;
};

export const ShopCard = ({ shop }: ShopCardProps) => (
  <article className="rounded-[2rem] border border-[var(--border)] bg-white/85 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] transition hover:-translate-y-1">
    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-2xl tracking-tight">{shop.name}</h2>
          <StatusBadge value={shop.freshnessLabel} />
        </div>
        <p className="mt-2 text-[var(--muted)]">
          {shop.address}, {shop.city}, {shop.state} {shop.postalCode}
        </p>
        <p className="mt-3 text-sm font-medium text-[var(--muted)]">
          {formatReportCount(shop.reportCount)} · Last reported {formatRelativeTime(shop.lastReportedAt)}
        </p>
      </div>

      <div className="flex gap-3">
        <Link
          to={`/shops/${shop.slug}`}
          className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--panel)]"
        >
          View details
        </Link>
        <Link
          to={`/shops/${shop.slug}/report`}
          className="rounded-full bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
        >
          Submit report
        </Link>
      </div>
    </div>

    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      <div className="rounded-[1.25rem] bg-[var(--panel)] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Download</p>
        <p className="mt-2 text-2xl font-semibold">{formatMbps(shop.averageDownloadMbps)}</p>
      </div>
      <div className="rounded-[1.25rem] bg-[var(--panel)] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Upload</p>
        <p className="mt-2 text-2xl font-semibold">{formatMbps(shop.averageUploadMbps)}</p>
      </div>
      <div className="rounded-[1.25rem] bg-[var(--panel)] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Ping</p>
        <p className="mt-2 text-2xl font-semibold">{formatPing(shop.averagePingMs)}</p>
      </div>
    </div>
  </article>
);
