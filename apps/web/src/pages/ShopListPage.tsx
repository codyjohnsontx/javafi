import { useSearchParams } from "react-router-dom";

import { ShopCard } from "../components/shops/ShopCard.js";
import { EmptyState } from "../components/ui/EmptyState.js";
import { useShops } from "../hooks/useShops.js";
import type { ShopSort } from "../lib/contracts.js";

const validSorts: ShopSort[] = ["fastest", "recent"];

export const ShopListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sort = validSorts.includes(searchParams.get("sort") as ShopSort)
    ? (searchParams.get("sort") as ShopSort)
    : "fastest";
  const city = searchParams.get("city") ?? "";
  const state = searchParams.get("state") ?? "";

  const params = {
    sort,
    city: city || undefined,
    state: state || undefined,
    limit: 20,
    page: 1,
  };

  const shops = useShops(params);

  const updateParam = (key: string, value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }

    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2.25rem] border border-[var(--border)] bg-white/85 p-7 shadow-[0_20px_80px_rgba(15,23,42,0.06)] sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Shop directory</p>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-5xl tracking-tight">Find a cafe that can carry a workday.</h1>
            <p className="mt-3 max-w-2xl text-[var(--muted)]">
              Compare crowdsourced coffee shop speed reports, then choose the spot that fits your calls, uploads, and focus time.
            </p>
          </div>

          <div className="grid w-full gap-4 sm:grid-cols-3 lg:max-w-2xl">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[var(--ink)]">Sort</span>
              <select
                value={sort}
                onChange={(event) => updateParam("sort", event.target.value)}
                className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3"
              >
                <option value="fastest">Fastest</option>
                <option value="recent">Most recent</option>
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[var(--ink)]">City</span>
              <input
                value={city}
                onChange={(event) => updateParam("city", event.target.value)}
                placeholder="Austin"
                className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[var(--ink)]">State</span>
              <input
                value={state}
                onChange={(event) => updateParam("state", event.target.value.toUpperCase())}
                maxLength={2}
                placeholder="TX"
                className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-4 py-3 uppercase"
              />
            </label>
          </div>
        </div>
      </section>

      {shops.isLoading ? <p className="text-[var(--muted)]">Loading coffee shops...</p> : null}
      {shops.isError ? (
        <EmptyState
          title="Could not load coffee shops"
          description="The frontend could not reach the JavaFi API. Check your backend port and VITE_API_BASE_URL."
        />
      ) : null}

      {shops.data && shops.data.items.length === 0 ? (
        <EmptyState
          title="No shops match these filters"
          description="Try a different city or clear the state filter to see more cafes."
        />
      ) : null}

      <div className="space-y-5">
        {shops.data?.items.map((shop) => (
          <ShopCard key={shop.id} shop={shop} />
        ))}
      </div>
    </div>
  );
};
