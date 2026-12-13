import type { EventDetail, EventDetailResponse } from "@/api/types";

// TEMPORARY until the batches endpoint exists
export function addTemporaryBatches(event: EventDetailResponse): EventDetail {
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
