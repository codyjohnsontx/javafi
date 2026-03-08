type EmptyStateProps = {
  title: string;
  description: string;
};

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/68 p-8 text-center shadow-[0_8px_24px_rgba(29,39,51,0.04)]">
    <h2 className="font-display text-2xl">{title}</h2>
    <p className="mt-3 text-[var(--muted)]">{description}</p>
  </div>
);
