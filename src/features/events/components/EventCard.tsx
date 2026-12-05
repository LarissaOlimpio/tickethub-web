import { Link } from "@tanstack/react-router";
import { CalendarDays, MapPin } from "lucide-react";
import type { Event } from "@/api/types";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const gradients: Record<Event["category"], string> = {
  music: "from-violet-600 via-fuchsia-500 to-rose-400",
  technology: "from-sky-700 via-cyan-500 to-teal-300",
  party: "from-orange-500 via-pink-500 to-purple-600",
  food: "from-amber-500 via-orange-400 to-rose-300",
};

export function EventCard({ event }: { event: Event }) {
  return (
    <Link
      to="/events/$slug"
      params={{ slug: event.slug }}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700"
    >
      <div
        className={`relative flex h-44 items-end overflow-hidden bg-gradient-to-br ${gradients[event.category]} p-5`}
      >
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-12 size-48 rounded-full border-[24px] border-white/15"
        />
        <div
          aria-hidden="true"
          className="absolute right-16 -top-16 size-36 rounded-full bg-white/10"
        />
        {event.soldOut && (
          <span className="absolute right-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white">
            Esgotado
          </span>
        )}
        <span className="relative rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {event.category === "music"
            ? "Música"
            : event.category === "technology"
              ? "Tecnologia"
              : event.category === "party"
                ? "Festas"
                : "Gastronomia"}
        </span>
      </div>
      <div className="space-y-3 p-5">
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays aria-hidden="true" size={16} />
          {dateFormat.format(new Date(event.startsAt))}
        </p>
        <h2 className="text-lg font-bold text-slate-950 group-hover:text-violet-700">
          {event.title}
        </h2>
        <p className="flex items-center gap-2 text-sm text-slate-600">
          <MapPin aria-hidden="true" size={16} />
          {event.venue} · {event.city}
        </p>
        <p className="pt-1 text-sm text-slate-600">
          a partir de{" "}
          <strong className="text-base text-slate-950">
            {currency.format(event.minPriceCents / 100)}
          </strong>
        </p>
      </div>
    </Link>
  );
}
