import { createFileRoute } from "@tanstack/react-router";
import type { EventCategory, EventOrder, EventsFilters } from "@/api/types";
import { EventsCatalog } from "@/features/events/components/EventsCatalog";

const categories: EventCategory[] = ["music", "technology", "party", "food"];
const orders: EventOrder[] = ["date", "price_asc", "price_desc"];

function validateSearch(search: Record<string, unknown>): EventsFilters {
  const q = typeof search.q === "string" ? search.q : undefined;
  const category =
    typeof search.category === "string" &&
    categories.includes(search.category as EventCategory)
      ? (search.category as EventCategory)
      : undefined;
  const city = typeof search.city === "string" ? search.city : undefined;
  const order =
    typeof search.order === "string" &&
    orders.includes(search.order as EventOrder)
      ? (search.order as EventOrder)
      : "date";
  return { q, category, city, order };
}

export const Route = createFileRoute("/_public/")({
  validateSearch,
  component: EventsCatalog,
});
