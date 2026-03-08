import { Link } from "react-router-dom";

import { ShopCard } from "../components/shops/ShopCard.js";
import { EmptyState } from "../components/ui/EmptyState.js";
import { useShops } from "../hooks/useShops.js";

const reasons = [
  {
    title: "Scan before you commute",
    description: "See which cafes have recent, credible speed reports instead of gambling on your next work block.",
  },
  {
    title: "Compare what matters",
    description: "Download, upload, ping, freshness, and notes are surfaced at a glance so remote workers can decide fast.",
  },
  {
    title: "Contribute in under a minute",
    description: "Anonymous report submission keeps the MVP lightweight and makes it easy to leave a useful note after a speed test.",
  },
];

export const HomePage = () => {
  const featuredShops = useShops({ sort: "fastest", limit: 3, page: 1 });

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.9fr]">
        <div className="rounded-[2.5rem] border border-[var(--border)] bg-[linear-gradient(135deg,rgba(255,251,235,0.98),rgba(255,255,255,0.92))] p-8 shadow-[0_25px_90px_rgba(15,23,42,0.08)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">GasBuddy for cafe internet</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight tracking-tight sm:text-6xl">
            Pick your next coffee shop by WiFi quality, not luck.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            JavaFi helps remote workers compare coffee shop connection quality using fresh, crowdsourced speed reports and practical notes.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/shops"
              className="inline-flex items-center justify-center rounded-full bg-[var(--ink)] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5"
            >
              Browse coffee shops
            </Link>
            <Link
              to="/shops/rainline-cafe-seattle"
              className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white/85 px-6 py-3 font-semibold text-[var(--ink)] transition hover:bg-[var(--panel)]"
            >
              See a live example
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[2rem] border border-[var(--border)] bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">What you get</p>
            <div className="mt-5 grid gap-4">
              <div>
                <p className="font-display text-3xl">Fastest ranking</p>
                <p className="mt-2 text-[var(--muted)]">Sort by average download speed and spot the strongest work-friendly cafes immediately.</p>
              </div>
              <div>
                <p className="font-display text-3xl">Freshness labels</p>
                <p className="mt-2 text-[var(--muted)]">Know whether the data is fresh, recent, or stale before you trust it.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(217,249,239,0.88),rgba(255,255,255,0.92))] p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Built for remote work</p>
            <p className="mt-4 font-display text-3xl tracking-tight">Find a spot that can actually handle calls, uploads, and heads-down sessions.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {reasons.map((reason) => (
          <div key={reason.title} className="rounded-[2rem] border border-[var(--border)] bg-white/80 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.05)]">
            <h2 className="font-display text-2xl">{reason.title}</h2>
            <p className="mt-3 leading-7 text-[var(--muted)]">{reason.description}</p>
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Featured shops</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight">Current top WiFi picks</h2>
          </div>
          <Link to="/shops" className="text-sm font-semibold text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4">
            View all shops
          </Link>
        </div>

        {featuredShops.isLoading ? <p className="text-[var(--muted)]">Loading current cafe rankings...</p> : null}
        {featuredShops.isError ? (
          <EmptyState
            title="Could not load featured shops"
            description="Check that the API is running and your VITE_API_BASE_URL points at the JavaFi backend."
          />
        ) : null}
        {featuredShops.data?.items.map((shop) => <ShopCard key={shop.id} shop={shop} />)}
      </section>
    </div>
  );
};
