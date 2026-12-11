import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getEventCities, getEvents } from "@/api/events";
import type { EventsFilters } from "@/api/types";

export function useEvents(filters: EventsFilters) {
  return useInfiniteQuery({
    queryKey: ["events", filters],
    queryFn: ({ pageParam, signal }) => getEvents(filters, pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage) =>
      lastPage.last ? undefined : lastPage.page + 1,
  });
}

export function useEventCities() {
  return useQuery({
    queryKey: ["event-cities"],
    queryFn: ({ signal }) => getEventCities(signal),
  });
}
