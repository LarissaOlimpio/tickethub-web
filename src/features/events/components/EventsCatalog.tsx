import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { LoaderCircle } from "lucide-react";
import type { EventsFilters } from "@/api/types";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { useEventCities, useEvents } from "../hooks/useEvents";
import { EventsFilters as FilterControls } from "./EventsFilters";
import { EventsGrid } from "./EventsGrid";
import { EventsHero } from "./EventsHero";

export function EventsCatalog() {
  const filters = useSearch({ from: "/_public/" });
  const navigate = useNavigate({ from: "/" });
  const [searchText, setSearchText] = useState(filters.q ?? "");
  useEffect(() => {
    const timeout = window.setTimeout(() => setSearchText(filters.q ?? ""), 0);
    return () => window.clearTimeout(timeout);
  }, [filters.q]);
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (searchText !== (filters.q ?? ""))
        void navigate({
          search: (previous) => ({
            ...previous,
            q: searchText.trim() || undefined,
          }),
        });
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [filters.q, navigate, searchText]);

  const eventsQuery = useEvents(filters);
  const citiesQuery = useEventCities();
  const allEvents = useMemo(
    () => eventsQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [eventsQuery.data],
  );
  const total = eventsQuery.data?.pages[0]?.totalElements ?? 0;
  const { fetchNextPage, hasNextPage, isFetchingNextPage } = eventsQuery;
  const loadNext = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);
  const sentinelRef = useInfiniteScroll(
    loadNext,
    Boolean(hasNextPage) && !isFetchingNextPage,
  );
  const updateFilters = (next: EventsFilters) =>
    void navigate({ search: (previous) => ({ ...previous, ...next }) });
  const clearFilters = () => {
    setSearchText("");
    void navigate({ search: () => ({}) });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <EventsHero value={searchText} onChange={setSearchText} />
      <section className="mx-auto max-w-7xl px-5 py-9 sm:py-12">
        <FilterControls
          filters={filters}
          cities={citiesQuery.data ?? []}
          onChange={updateFilters}
          onClear={clearFilters}
        />
        <div className="mb-5 mt-9 flex items-center justify-between border-b border-slate-200 pb-4">
          <h2 className="text-xl font-bold text-slate-950">Explore eventos</h2>
          <p aria-live="polite" className="text-sm text-slate-600">
            {eventsQuery.isPending
              ? "Buscando eventos…"
              : `${total} ${total === 1 ? "evento encontrado" : "eventos encontrados"}`}
          </p>
        </div>
        {eventsQuery.isPending ? (
          <EventsGrid events={[]} isLoading />
        ) : eventsQuery.isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-white p-10 text-center"
          >
            <p className="font-semibold text-slate-900">
              Não foi possível carregar os eventos.
            </p>
            <button
              type="button"
              onClick={() => void eventsQuery.refetch()}
              className="mt-4 rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800"
            >
              Tentar novamente
            </button>
          </div>
        ) : allEvents.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              Nenhum evento encontrado
            </h3>
            <p className="mt-2 text-slate-600">
              Experimente ajustar sua busca ou limpar os filtros.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <EventsGrid events={allEvents} />
            <div
              ref={sentinelRef}
              className="flex min-h-16 items-center justify-center"
              aria-hidden="true"
            >
              {eventsQuery.isFetchingNextPage && (
                <LoaderCircle
                  className="animate-spin text-violet-700"
                  aria-label="Carregando mais eventos"
                />
              )}
            </div>
            {eventsQuery.hasNextPage ? (
              <div className="text-center">
                <button
                  type="button"
                  onClick={loadNext}
                  disabled={eventsQuery.isFetchingNextPage}
                  className="rounded-xl border border-violet-700 px-6 py-3 font-semibold text-violet-800 hover:bg-violet-50 disabled:opacity-60"
                >
                  {eventsQuery.isFetchingNextPage
                    ? "Carregando…"
                    : "Carregar mais"}
                </button>
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-slate-500">
                Você viu todos os eventos
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
