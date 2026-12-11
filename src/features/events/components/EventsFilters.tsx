import type {
  EventCategory,
  EventOrder,
  EventsFilters as Filters,
} from "@/api/types";
import { categoryLabels } from "../lib/categories";

const categories: { value: EventCategory | undefined; label: string }[] = [
  { value: undefined, label: "Todos" },
  { value: "MUSIC", label: categoryLabels.MUSIC },
  { value: "TECHNOLOGY", label: categoryLabels.TECHNOLOGY },
  { value: "PARTY", label: categoryLabels.PARTY },
  { value: "FOOD", label: categoryLabels.FOOD },
];

export function EventsFilters({
  filters,
  cities,
  onChange,
  onClear,
}: {
  filters: Filters;
  cities: string[];
  onChange: (filters: Filters) => void;
  onClear: () => void;
}) {
  const active = Boolean(
    filters.q ||
    filters.category ||
    filters.city ||
    (filters.order && filters.order !== "date"),
  );
  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Categorias">
        {categories.map((category) => (
          <button
            key={category.label}
            type="button"
            aria-pressed={filters.category === category.value}
            onClick={() => onChange({ ...filters, category: category.value })}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 ${filters.category === category.value ? "border-violet-700 bg-violet-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-violet-400"}`}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="text-sm font-medium text-slate-700">
          Cidade
          <select
            aria-label="Filtrar por cidade"
            value={filters.city ?? ""}
            onChange={(event) =>
              onChange({ ...filters, city: event.target.value || undefined })
            }
            className="ml-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Todas as cidades</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          Ordenar por
          <select
            aria-label="Ordenar eventos"
            value={filters.order ?? "date"}
            onChange={(event) =>
              onChange({ ...filters, order: event.target.value as EventOrder })
            }
            className="ml-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="date">Data mais próxima</option>
            <option value="price_asc">Menor preço</option>
            <option value="price_desc">Maior preço</option>
          </select>
        </label>
        {active && (
          <button
            type="button"
            onClick={onClear}
            className="self-start text-sm font-semibold text-violet-700 underline decoration-violet-300 underline-offset-4 hover:text-violet-900 sm:ml-auto"
          >
            Limpar filtros
          </button>
        )}
      </div>
    </div>
  );
}
