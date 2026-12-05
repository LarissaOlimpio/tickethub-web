import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getEventCities, getEvents } from "@/api/events";
import type { EventsFilters } from "@/api/types";

export function useEvents(filters: EventsFilters) {
  return useInfiniteQuery({
    queryKey: ["events", filters],
    queryFn: ({ pageParam }) => getEvents(filters, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
}

export function useEventCities() {
  return useQuery({ queryKey: ["event-cities"], queryFn: getEventCities });
}
