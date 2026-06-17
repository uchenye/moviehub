export default function MovieGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-xl bg-slate-900"
        >
          <div className="aspect-[2/3] bg-slate-800" />

          <div className="space-y-2 p-4">
            <div className="h-4 rounded bg-slate-800" />
            <div className="h-4 w-1/2 rounded bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}