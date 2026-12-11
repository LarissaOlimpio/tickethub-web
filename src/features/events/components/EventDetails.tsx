import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { useEvent } from "../hooks/useEvent";
import { EventDetailsSkeleton } from "./EventDetailsSkeleton";
import { EventHero } from "./EventHero";
import { TicketPicker } from "./TicketPicker";

export function EventDetails({ slug }: { slug: string }) {
  const query = useEvent(slug);
  if (query.isPending) return <EventDetailsSkeleton />;
  if (query.isError)
    return (
      <main className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p role="alert" className="text-slate-700">
          Não foi possível carregar este evento.
        </p>
        <button
          type="button"
          onClick={() => void query.refetch()}
          className="mt-4 rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800"
        >
          Tentar novamente
        </button>
      </main>
    );
  if (!query.data)
    return (
      <main className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-950">
          Evento não encontrado
        </h1>
        <Link
          to="/"
          className="mt-5 inline-block font-semibold text-violet-700 underline underline-offset-4"
        >
          Voltar para eventos
        </Link>
      </main>
    );

  const event = query.data;
  return (
    <main className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_400px]">
      <article className="min-w-0">
        <EventHero event={event} />
        <section className="mt-9">
          <h2 className="text-xl font-bold text-slate-950">Sobre o evento</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">
            {event.description}
          </p>
        </section>
        {event.status === "FINISHED" && (
          <p
            role="status"
            className="mt-6 rounded-xl bg-amber-100 p-4 font-semibold text-amber-900"
          >
            Evento encerrado
          </p>
        )}
        <section className="mt-9 border-t border-slate-200 pt-7">
          <h2 className="text-xl font-bold text-slate-950">Local</h2>
          {event.address ? (
            <p className="mt-4 flex items-start gap-3 text-slate-700">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-violet-700"
                size={20}
              />
              <span>
                <span className="block font-semibold text-slate-900">
                  {event.address.venueName}
                </span>
                <span className="mt-1 block">
                  {event.address.addressLine} ? {event.address.city} ?{" "}
                  {event.address.uf}
                </span>
              </span>
            </p>
          ) : (
            <p className="mt-4 text-slate-700">Evento online</p>
          )}
        </section>
      </article>
      <TicketPicker
        key={event.slug}
        event={event}
        disabled={event.status === "FINISHED"}
      />
    </main>
  );
}
