import {
  eventCitiesSchema,
  eventPublicDetailSchema,
  eventsPageSchema,
} from "./schemas";
import { ApiError, apiGet } from "./http";
import type { EventDetail, EventsFilters, EventsPage } from "./types";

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

function addTemporaryBatch(
  event: ReturnType<typeof eventPublicDetailSchema.parse>,
): EventDetail {
  return {
    ...event,
    batches: [
      {
        id: `${event.id}-temporary`,
        name: "Lote 1",
        priceCents: event.minPriceCents,
        remaining: 50,
        soldOut: event.soldOut,
      },
    ],
  };
}

export async function getEventBySlug(
  slug: string,
  signal?: AbortSignal,
): Promise<EventDetail | null> {
  try {
    return addTemporaryBatch(
      await apiGet(
        `public/events/${encodeURIComponent(slug)}`,
        eventPublicDetailSchema,
        { signal },
      ),
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
