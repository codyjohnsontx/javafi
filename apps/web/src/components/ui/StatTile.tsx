type StatTileProps = {
  label: string;
  value: string;
  tone?: "default" | "accent";
};

export const StatTile = ({ label, value, tone = "default" }: StatTileProps) => (
  <div
    className={[
      "rounded-[1.25rem] border p-5 shadow-[0_10px_26px_rgba(29,39,51,0.05)]",
      tone === "accent"
        ? "border-[rgba(88,112,138,0.22)] bg-[rgba(255,255,255,0.82)]"
        : "border-[var(--border)] bg-white/72",
    ].join(" ")}
  >
    <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">{label}</p>
    <p className="mt-3 font-display text-3xl tracking-tight">{value}</p>
  </div>
);
