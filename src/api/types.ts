export type EventCategory = "music" | "technology" | "party" | "food";
export type EventOrder = "date" | "price_asc" | "price_desc";

export interface Event {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
  city: string;
  venue: string;
  startsAt: string;
  minPriceCents: number;
  soldOut: boolean;
}

export interface TicketBatch {
  id: string;
  name: string;
  priceCents: number;
  remaining: number;
  soldOut: boolean;
}

export interface EventDetail extends Event {
  description: string;
  address: string;
  batches: TicketBatch[];
}

export interface CouponValidation {
  code: string;
  percentOff: number;
}

export interface EventsFilters {
  q?: string;
  category?: EventCategory;
  city?: string;
  order?: EventOrder;
}

export interface EventsPage {
  items: Event[];
  nextCursor: string | null;
  total: number;
}
