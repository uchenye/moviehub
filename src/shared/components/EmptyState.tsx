interface EmptyStateProps {
  message?: string;
}

export default function EmptyState({
  message = "No movies found.",
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-slate-800 p-6 text-center">
      <p className="text-slate-400">
        {message}
      </p>
    </div>
  );
}