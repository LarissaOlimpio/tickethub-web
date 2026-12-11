import * as http from "./events.http";
import * as mock from "./events.mock";
import type { EventDetail, EventsFilters, EventsPage } from "./types";

const useMocks = import.meta.env.VITE_USE_MOCKS === "true";

export function getEvents(
  filters: EventsFilters,
  page: number,
  signal?: AbortSignal,
): Promise<EventsPage> {
  return useMocks
    ? mock.getEvents(filters, page)
    : http.getEvents(filters, page, signal);
}
export function getEventCities(signal?: AbortSignal): Promise<string[]> {
  return useMocks ? mock.getEventCities() : http.getEventCities(signal);
}
export function getEventBySlug(
  slug: string,
  signal?: AbortSignal,
): Promise<EventDetail | null> {
  return useMocks
    ? mock.getEventBySlug(slug)
    : http.getEventBySlug(slug, signal);
}
