import type { z } from "zod";
import type {
  eventCategorySchema,
  eventPublicDetailSchema,
  eventSummarySchema,
  eventsPageSchema,
} from "./schemas";

export type EventCategory = z.infer<typeof eventCategorySchema>;
export type Event = z.infer<typeof eventSummarySchema>;
export type EventOrder = "date" | "price_asc" | "price_desc";
export interface TicketBatch {
  id: string;
  name: string;
  priceCents: number;
  remaining: number;
  soldOut: boolean;
}
export type EventDetailResponse = z.infer<typeof eventPublicDetailSchema>;
export type EventDetail = EventDetailResponse & { batches: TicketBatch[] };
export interface CouponValidation {
  code: string;
  percentOff: number;
  validUntil: string;
}
export interface EventsFilters {
  q?: string;
  category?: EventCategory;
  city?: string;
  order?: EventOrder;
}
export type EventsPage = z.infer<typeof eventsPageSchema>;
