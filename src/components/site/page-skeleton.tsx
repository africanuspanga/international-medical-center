export function PageSkeleton() {
  return (
    <div aria-hidden="true">
      <section className="border-b border-line bg-surface">
        <div className="container-x grid gap-10 pb-16 pt-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <div className="h-4 w-48 animate-pulse rounded bg-navy-100" />
            <div className="mt-8 h-4 w-28 animate-pulse rounded bg-navy-100" />
            <div className="mt-4 h-12 w-full max-w-lg animate-pulse rounded-xl bg-navy-100" />
            <div className="mt-4 h-5 w-full max-w-md animate-pulse rounded bg-navy-100" />
            <div className="mt-8 flex gap-3">
              <div className="h-13 w-48 animate-pulse rounded-full bg-navy-100" />
              <div className="h-13 w-40 animate-pulse rounded-full bg-navy-100" />
            </div>
          </div>
          <div className="aspect-[4/3] animate-pulse rounded-3xl bg-navy-100" />
        </div>
      </section>
      <div className="container-x space-y-3 py-12">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-4 max-w-2xl animate-pulse rounded bg-navy-50" />
        ))}
      </div>
    </div>
  );
}
