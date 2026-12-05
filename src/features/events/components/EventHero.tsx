import { CalendarDays, MapPin } from "lucide-react";
import type { EventDetail } from "@/api/types";

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});
const gradients: Record<EventDetail["category"], string> = {
  music: "from-violet-700 via-fuchsia-500 to-rose-400",
  technology: "from-sky-800 via-cyan-600 to-teal-300",
  party: "from-orange-500 via-pink-500 to-purple-600",
  food: "from-amber-500 via-orange-400 to-rose-300",
};

export function EventHero({ event }: { event: EventDetail }) {
  const category =
    event.category === "music"
      ? "Música"
      : event.category === "technology"
        ? "Tecnologia"
        : event.category === "party"
          ? "Festas"
          : "Gastronomia";
  return (
    <>
      <div
        aria-hidden="true"
        className={`relative h-56 overflow-hidden rounded-2xl bg-gradient-to-br ${gradients[event.category]} sm:h-72`}
      >
        <div className="absolute -right-8 -top-12 size-64 rounded-full border-[32px] border-white/15" />
        <div className="absolute bottom-8 left-12 size-32 rounded-full bg-white/10" />
      </div>
      <div className="mt-6">
        <span className="inline-flex rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-800">
          {category}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          {event.title}
        </h1>
        <div className="mt-4 flex flex-col gap-3 text-slate-600 sm:flex-row sm:gap-6">
          <p className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" size={18} />
            {dateFormat.format(new Date(event.startsAt))}
          </p>
          <p className="flex items-center gap-2">
            <MapPin aria-hidden="true" size={18} />
            {event.venue} · {event.city}
          </p>
        </div>
      </div>
    </>
  );
}
