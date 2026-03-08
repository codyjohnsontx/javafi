type StatTileProps = {
  label: string;
  value: string;
  tone?: "default" | "accent";
};

export const StatTile = ({ label, value, tone = "default" }: StatTileProps) => (
  <div
    className={[
      "rounded-[1.5rem] border p-5 shadow-[0_14px_40px_rgba(15,23,42,0.06)]",
      tone === "accent"
        ? "border-amber-200 bg-[linear-gradient(180deg,rgba(254,243,199,0.95),rgba(255,255,255,0.96))]"
        : "border-[var(--border)] bg-white/90",
    ].join(" ")}
  >
    <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">{label}</p>
    <p className="mt-3 font-display text-3xl tracking-tight">{value}</p>
  </div>
);
