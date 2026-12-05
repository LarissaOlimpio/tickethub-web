export function EventDetailsSkeleton() {
  return (
    <main
      aria-label="Carregando evento"
      className="mx-auto grid max-w-7xl gap-8 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_400px]"
    >
      <div className="space-y-5">
        <div className="h-56 animate-pulse rounded-2xl bg-gradient-to-br from-violet-200 to-orange-100 sm:h-72" />
        <div className="h-5 w-24 animate-pulse rounded bg-slate-200" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
        <div className="mt-10 h-40 animate-pulse rounded bg-slate-100" />
      </div>
      <div className="h-[520px] animate-pulse rounded-2xl border border-slate-200 bg-white" />
    </main>
  );
}
