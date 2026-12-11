import type { EventDetail, EventsFilters, EventsPage } from "./types";
import { events } from "../mocks/events";
import { eventDetails } from "../mocks/event-details";

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");

export async function getEvents(
  filters: EventsFilters,
  page: number,
): Promise<EventsPage> {
  await delay();
  let result = events.filter(
    (event) =>
      (!filters.q ||
        normalize(`${event.title} ${event.city ?? ""}`).includes(
          normalize(filters.q),
        )) &&
      (!filters.category || event.category === filters.category) &&
      (!filters.city || event.city === filters.city),
  );
  if (filters.order === "price_asc")
    result = result.toSorted((a, b) => a.minPriceCents - b.minPriceCents);
  else if (filters.order === "price_desc")
    result = result.toSorted((a, b) => b.minPriceCents - a.minPriceCents);
  else
    result = result.toSorted(
      (a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt),
    );
  const size = 8;
  const pageCount = Math.ceil(result.length / size);
  return {
    items: result.slice(page * size, (page + 1) * size),
    page,
    size,
    totalElements: result.length,
    totalPages: pageCount,
    last: page >= pageCount - 1,
  };
}

export async function getEventCities(): Promise<string[]> {
  await delay();
  return [
    ...new Set(events.flatMap((event) => (event.city ? [event.city] : []))),
  ].toSorted((a, b) => a.localeCompare(b, "pt-BR"));
}

export async function getEventBySlug(
  slug: string,
): Promise<EventDetail | null> {
  await delay();
  return eventDetails.find((event) => event.slug === slug) ?? null;
}
