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
    <main className="min-w-0 p-5 sm:p-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-950">Eventos</h1>
      {query.isPending ? (
        <div
          aria-label="Carregando eventos"
          className="space-y-3"
          role="status"
        >
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="h-14 animate-pulse rounded-lg bg-slate-200"
            />
          ))}
        </div>
      ) : query.isError ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-white p-6 text-red-800"
        >
          <p>
            {query.error instanceof ApiError && query.error.status === 403
              ? "Você não tem permissão para visualizar estes eventos."
              : getErrorMessage(query.error)}
          </p>
          <button
            type="button"
            onClick={() => void query.refetch()}
            className="mt-3 font-semibold underline"
          >
            Tentar novamente
          </button>
        </div>
      ) : query.data.content.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-700">
          Nenhum evento ainda
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  {["Título", "Data", "Cidade", "Status", "Categoria"].map(
                    (label) => (
                      <th key={label} className="px-4 py-3 font-semibold">
                        {label}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {query.data.content.map((event) => (
                  <tr key={event.id}>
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
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${event.publicationStatus === "PUBLISHED" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-900"}`}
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
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              disabled={query.data.number <= 0}
              onClick={() => setPage(query.data.number - 1)}
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold disabled:opacity-50"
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
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold disabled:opacity-50"
            >
              Próxima
            </button>
          </div>
        </>
      )}
    </main>
  );
}
