type EmptyStateProps = {
  title: string;
  description: string;
};

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="rounded-[2rem] border border-dashed border-[var(--border)] bg-white/75 p-8 text-center">
    <h2 className="font-display text-2xl">{title}</h2>
    <p className="mt-3 text-[var(--muted)]">{description}</p>
  </div>
);
