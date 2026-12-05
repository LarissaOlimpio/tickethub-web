import { Search } from "lucide-react";

export function EventsHero({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <section className="bg-gradient-to-br from-violet-950 via-violet-900 to-indigo-800 px-5 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-violet-200">
          Viva momentos inesquecíveis
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Encontre seu próximo evento
        </h1>
        <p className="mt-4 text-lg text-violet-100">
          Shows, workshops, festas e muito mais
        </p>
        <label className="mt-8 flex max-w-2xl items-center gap-3 rounded-xl bg-white px-4 py-3 text-slate-500 shadow-xl focus-within:ring-4 focus-within:ring-violet-300">
          <Search aria-hidden="true" size={21} />
          <span className="sr-only">Buscar eventos por nome ou cidade</span>
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Busque por evento ou cidade"
            className="min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400"
          />
        </label>
      </div>
    </section>
  );
}
