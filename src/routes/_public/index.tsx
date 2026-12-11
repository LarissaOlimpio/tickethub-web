import { z } from "zod";
import { createFileRoute } from "@tanstack/react-router";
import type { EventsFilters } from "@/api/types";
import { EventsCatalog } from "@/features/events/components/EventsCatalog";

const categorySchema = z.enum(["MUSIC", "TECHNOLOGY", "PARTY", "FOOD"]);
const orderSchema = z.enum(["date", "price_asc", "price_desc"]);

function validateSearch(search: Record<string, unknown>): EventsFilters {
  const q = typeof search.q === "string" ? search.q : undefined;
  const category = categorySchema.safeParse(search.category).success
    ? categorySchema.parse(search.category)
    : undefined;
  const city = typeof search.city === "string" ? search.city : undefined;
  const parsedOrder = orderSchema.safeParse(search.order);
  const order = parsedOrder.success ? parsedOrder.data : "date";
  return { q, category, city, order };
}

export const Route = createFileRoute("/_public/")({
  validateSearch,
  component: EventsCatalog,
});
