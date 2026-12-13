import {
  eventCitiesSchema,
  eventPublicDetailSchema,
  eventsPageSchema,
} from "./schemas";
import { ApiError, apiGet } from "./http";
import type { EventDetail, EventsFilters, EventsPage } from "./types";
import { addTemporaryBatches } from "@/features/events/lib/temporaryBatches";

export function getEvents(
  filters: EventsFilters,
  page: number,
  signal?: AbortSignal,
): Promise<EventsPage> {
  return apiGet("public/events", eventsPageSchema, {
    params: { ...filters, page, size: 8 },
    signal,
  });
}

export function getEventCities(signal?: AbortSignal): Promise<string[]> {
  return apiGet("public/events/cities", eventCitiesSchema, { signal });
}

export async function getEventBySlug(
  slug: string,
  signal?: AbortSignal,
): Promise<EventDetail | null> {
  try {
    const event = await apiGet(
      `public/events/${encodeURIComponent(slug)}`,
      eventPublicDetailSchema,
      { signal },
    );
    return addTemporaryBatches(event);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
