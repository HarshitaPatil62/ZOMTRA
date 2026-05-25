export default function GlobalLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="skeleton h-10 w-48 rounded-full" />
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="skeleton aspect-[5/3] rounded-3xl" />
        <div className="skeleton aspect-[5/3] rounded-3xl" />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-3xl border border-border bg-surface p-3">
            <div className="skeleton aspect-[16/10] rounded-2xl" />
            <div className="mt-3 space-y-2">
              <div className="skeleton h-3 w-2/3 rounded" />
              <div className="skeleton h-3 w-1/2 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
