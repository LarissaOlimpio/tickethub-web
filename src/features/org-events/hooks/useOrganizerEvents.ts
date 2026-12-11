import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/api/http";
import { organizerEventsPageSchema } from "../schemas";

export function useOrganizerEvents(page: number) {
  return useQuery({
    queryKey: ["organizer-events", page],
    queryFn: ({ signal }) =>
      apiGet("event", organizerEventsPageSchema, {
        params: { page, size: 10 },
        signal,
        auth: true,
      }),
  });
}
