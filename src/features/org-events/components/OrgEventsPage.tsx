import { useState } from "react";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { ApiError } from "@/api/http";
import { getErrorMessage } from "@/lib/errors";
import { useOrganizerEvents } from "../hooks/useOrganizerEvents";
import { CouponsModal } from "@/features/coupons/components/CouponsModal";

const categoryLabels = {
  MUSIC: "Música",
  TECHNOLOGY: "Tecnologia",
  PARTY: "Festa",
  FOOD: "Gastronomia",
};
const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function OrgEventsPage() {
  const [page, setPage] = useState(0);
  const [couponsEvent, setCouponsEvent] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const query = useOrganizerEvents(page);

  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <div className="mb-5 shrink-0">
        <p className="mb-1 text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
          Painel do organizador
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Eventos
        </h1>
        <p className="mt-1 text-slate-600">
          Acompanhe os eventos da sua organização.
        </p>
      </div>
      {query.isPending ? (
        <div
          aria-label="Carregando eventos"
          className="min-h-0 flex-1 overflow-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          role="status"
        >
          <div className="sticky top-0 mb-3 h-10 animate-pulse rounded-lg bg-slate-100" />
          {Array.from({ length: 10 }, (_, index) => (
            <div
              key={index}
              className="my-2 h-10 animate-pulse rounded-lg bg-slate-100"
            />
          ))}
        </div>
      ) : query.isError ? (
        <div
          role="alert"
          className="flex min-h-0 flex-1 flex-col items-center justify-center rounded-2xl border border-red-200 bg-white p-8 text-center text-red-800 shadow-sm"
        >
          <p>
            {query.error instanceof ApiError && query.error.status === 403
              ? "Você não tem permissão para visualizar estes eventos."
              : getErrorMessage(query.error)}
          </p>
          <button
            type="button"
            onClick={() => void query.refetch()}
            className="mt-4 rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
          >
            Tentar novamente
          </button>
        </div>
      ) : query.data.content.length === 0 ? (
        <p className="flex min-h-0 flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center text-slate-700 shadow-sm">
          Nenhum evento ainda
        </p>
      ) : (
        <>
          <div className="min-h-0 min-w-0 flex-1 overflow-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="sticky top-0 z-10 bg-violet-50 text-slate-700 shadow-sm">
                <tr>
                  {[
                    "Título",
                    "Data",
                    "Cidade",
                    "Status",
                    "Categoria",
                    "Ações",
                  ].map((label) => (
                    <th key={label} className="px-4 py-2.5 font-semibold">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {query.data.content.map((event) => (
                  <tr
                    key={event.id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <td className="px-4 py-2.5 font-semibold text-slate-900">
                      {event.title}
                    </td>
                    <td className="px-4 py-2.5 text-slate-700">
                      {dateFormatter.format(new Date(event.date))}
                    </td>
                    <td className="px-4 py-2.5 text-slate-700">
                      {event.remote ? "Online" : (event.address?.city ?? "—")}
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${event.publicationStatus === "PUBLISHED" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-700"}`}
                      >
                        {event.publicationStatus === "DRAFT"
                          ? "Rascunho"
                          : "Publicado"}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-700">
                      {categoryLabels[event.category]}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        type="button"
                        title="Cupons"
                        aria-label="Cupons"
                        onClick={() =>
                          setCouponsEvent({ id: event.id, title: event.title })
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-violet-50 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-violet-700"
                      >
                        <Tag aria-hidden="true" size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex shrink-0 items-center justify-end gap-3 text-sm text-slate-500">
            <span aria-live="polite">
              Página {query.data.number + 1} de{" "}
              {Math.max(query.data.totalPages, 1)}
            </span>
            <button
              type="button"
              aria-label="Página anterior"
              disabled={query.data.number <= 0}
              onClick={() => setPage(query.data.number - 1)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:text-slate-300"
            >
              <ChevronLeft aria-hidden="true" size={18} />
            </button>
            <button
              type="button"
              aria-label="Próxima página"
              disabled={query.data.number + 1 >= query.data.totalPages}
              onClick={() => setPage(query.data.number + 1)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:text-slate-300"
            >
              <ChevronRight aria-hidden="true" size={18} />
            </button>
          </div>
        </>
      )}
      {couponsEvent && (
        <CouponsModal
          key={couponsEvent.id}
          eventId={couponsEvent.id}
          eventTitle={couponsEvent.title}
          onClose={() => setCouponsEvent(null)}
        />
      )}
    </main>
  );
}
