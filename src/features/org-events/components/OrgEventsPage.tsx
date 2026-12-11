import { useState } from "react";
import { ApiError } from "@/api/http";
import { getErrorMessage } from "@/lib/errors";
import { useOrganizerEvents } from "../hooks/useOrganizerEvents";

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
  const query = useOrganizerEvents(page);

  return (
    <main className="min-w-0">
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
          Painel do organizador
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Eventos
        </h1>
        <p className="mt-2 text-slate-600">
          Acompanhe os eventos da sua organização.
        </p>
      </div>
      {query.isPending ? (
        <div
          aria-label="Carregando eventos"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          role="status"
        >
          <div className="mb-4 h-12 animate-pulse rounded-lg bg-slate-100" />
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="my-3 h-14 animate-pulse rounded-lg bg-slate-100"
            />
          ))}
        </div>
      ) : query.isError ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white p-8 text-center text-red-800 shadow-sm"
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
        <p className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center text-slate-700 shadow-sm">
          Nenhum evento ainda
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-violet-50 text-slate-700">
                <tr>
                  {["Título", "Data", "Cidade", "Status", "Categoria"].map(
                    (label) => (
                      <th key={label} className="px-4 py-4 font-semibold">
                        {label}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {query.data.content.map((event) => (
                  <tr
                    key={event.id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {event.title}
                    </td>
                    <td className="px-4 py-4 text-slate-700">
                      {dateFormatter.format(new Date(event.date))}
                    </td>
                    <td className="px-4 py-4 text-slate-700">
                      {event.remote ? "Online" : (event.address?.city ?? "—")}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${event.publicationStatus === "PUBLISHED" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-700"}`}
                      >
                        {event.publicationStatus === "DRAFT"
                          ? "Rascunho"
                          : "Publicado"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-slate-700">
                      {categoryLabels[event.category]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <button
              type="button"
              disabled={query.data.number <= 0}
              onClick={() => setPage(query.data.number - 1)}
              className="rounded-lg border border-violet-700 px-4 py-2 font-semibold text-violet-800 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Anterior
            </button>
            <p aria-live="polite" className="text-sm text-slate-600">
              Página {query.data.number + 1} de{" "}
              {Math.max(query.data.totalPages, 1)}
            </p>
            <button
              type="button"
              disabled={query.data.number + 1 >= query.data.totalPages}
              onClick={() => setPage(query.data.number + 1)}
              className="rounded-lg border border-violet-700 px-4 py-2 font-semibold text-violet-800 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Próxima
            </button>
          </div>
        </>
      )}
    </main>
  );
}
