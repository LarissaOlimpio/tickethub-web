import type { EventDetail, EventsFilters, EventsPage } from "./types";
import { events } from "../mocks/events";
import { eventDetails } from "../mocks/event-details";

const PAGE_SIZE = 8;
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");

export async function getEvents(
  filters: EventsFilters,
  cursor: string | null,
): Promise<EventsPage> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  let result = events.filter((event) => {
    const matchesQuery =
      !filters.q ||
      normalize(`${event.title} ${event.city}`).includes(normalize(filters.q));
    return (
      matchesQuery &&
      (!filters.category || event.category === filters.category) &&
      (!filters.city || event.city === filters.city)
    );
  });
  if (filters.order === "price_asc")
    result = result.toSorted((a, b) => a.minPriceCents - b.minPriceCents);
  else if (filters.order === "price_desc")
    result = result.toSorted((a, b) => b.minPriceCents - a.minPriceCents);
  else
    result = result.toSorted(
      (a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt),
    );
  const offset = cursor ? Number(cursor) : 0;
  const items = result.slice(offset, offset + PAGE_SIZE);
  const nextOffset = offset + items.length;
  return {
    items,
    nextCursor: nextOffset < result.length ? String(nextOffset) : null,
    total: result.length,
  };
}

export async function getEventCities(): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...new Set(events.map((event) => event.city))].toSorted((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

export async function getEventBySlug(
  slug: string,
): Promise<EventDetail | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return eventDetails.find((event) => event.slug === slug) ?? null;
}
