import { useQuery } from "@tanstack/react-query";
import { getEventBySlug } from "@/api/events";

export function useEvent(slug: string) {
  return useQuery({
    queryKey: ["event", slug],
    queryFn: ({ signal }) => getEventBySlug(slug, signal),
  });
}
