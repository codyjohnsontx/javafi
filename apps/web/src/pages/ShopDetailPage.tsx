import { Link, useParams } from "react-router-dom";

import { EmptyState } from "../components/ui/EmptyState.js";
import { StatTile } from "../components/ui/StatTile.js";
import { StatusBadge } from "../components/ui/StatusBadge.js";
import { useShop } from "../hooks/useShop.js";
import { formatMbps, formatPing, formatRelativeTime, formatReportCount } from "../lib/format.js";

export const ShopDetailPage = () => {
  const { slug } = useParams();
  const shop = useShop(slug);

  if (shop.isLoading) {
    return <p className="text-[var(--muted)]">Loading shop details...</p>;
  }

  if (shop.isError || !shop.data) {
    return (
      <EmptyState
        title="Could not load this coffee shop"
        description="The shop may not exist, or the API may not be reachable right now."
      />
    );
  }

  const { data } = shop;

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-[var(--border)] bg-white/76 p-7 shadow-[0_14px_40px_rgba(29,39,51,0.05)] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">{data.city}, {data.state}</p>
              <StatusBadge value={data.freshnessLabel} />
            </div>
            <h1 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">{data.name}</h1>
            <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">{data.address}, {data.city}, {data.state} {data.postalCode}</p>
            <p className="mt-4 text-sm font-medium text-[var(--muted)]">
              {formatReportCount(data.reportCount)} · Last reported {formatRelativeTime(data.lastReportedAt)}
            </p>
          </div>

          <Link
            to={`/shops/${data.slug}/report`}
            className="inline-flex rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--ink)]"
          >
            Submit a new report
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatTile label="Average download" value={formatMbps(data.averageDownloadMbps)} tone="accent" />
          <StatTile label="Average upload" value={formatMbps(data.averageUploadMbps)} />
          <StatTile label="Average ping" value={formatPing(data.averagePingMs)} />
          <StatTile label="Report count" value={String(data.reportCount)} />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[1.75rem] border border-[var(--border)] bg-white/74 p-5 shadow-[0_10px_30px_rgba(29,39,51,0.05)] sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Recent reports</p>
              <h2 className="mt-2 font-display text-2xl tracking-tight">Recent reports</h2>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {data.recentReports.map((report) => (
              <div key={report.id} className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--panel)]/80 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex gap-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Download</p>
                      <p className="mt-1 text-xl font-semibold">{formatMbps(report.downloadMbps)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Upload</p>
                      <p className="mt-1 text-xl font-semibold">{formatMbps(report.uploadMbps)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Ping</p>
                      <p className="mt-1 text-xl font-semibold">{report.pingMs} ms</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--muted)]">{formatRelativeTime(report.createdAt)}</p>
                </div>

                {report.note ? <p className="mt-3 leading-7 text-[var(--muted)]">{report.note}</p> : null}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-[var(--border)] bg-white/74 p-5 shadow-[0_10px_30px_rgba(29,39,51,0.05)] sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Remote worker notes</p>
          <h2 className="mt-2 font-display text-2xl tracking-tight">Notes</h2>
          <div className="mt-5 space-y-3">
            {data.recentNotes.length > 0 ? (
              data.recentNotes.map((note) => (
                <div key={note.id} className="rounded-[1.25rem] bg-[var(--panel)]/80 p-4">
                  <p className="leading-7 text-[var(--ink)]">{note.note}</p>
                  <p className="mt-3 text-sm font-medium text-[var(--muted)]">{formatRelativeTime(note.createdAt)}</p>
                </div>
              ))
            ) : (
              <EmptyState
                title="No notes yet"
                description="The speed data is here, but nobody has left practical context for this cafe yet."
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
