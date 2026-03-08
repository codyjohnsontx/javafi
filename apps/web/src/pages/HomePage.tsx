import { Link } from "react-router-dom";

import { ShopCard } from "../components/shops/ShopCard.js";
import { EmptyState } from "../components/ui/EmptyState.js";
import { useShops } from "../hooks/useShops.js";

export const HomePage = () => {
  const featuredShops = useShops({ sort: "fastest", limit: 3, page: 1 });

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-[var(--border)] bg-white/72 p-8 shadow-[0_14px_42px_rgba(29,39,51,0.05)] sm:p-9">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Coffee shop WiFi reports</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          Find a cafe with reliable internet.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
          Browse recent speed reports, compare averages, and pick a better place to work.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to="/shops"
            className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--ink)]"
          >
            Browse shops
          </Link>
          <Link
            to="/shops/rainline-cafe-seattle"
            className="inline-flex items-center justify-center text-sm font-semibold text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4"
          >
            View sample shop
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">Live data</p>
            <h2 className="mt-2 font-display text-3xl tracking-tight">Top reported shops</h2>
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
