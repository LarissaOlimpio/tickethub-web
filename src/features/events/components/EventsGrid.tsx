import type { Event } from "@/api/types";
import { EventCard } from "./EventCard";
import { EventCardSkeleton } from "./EventCardSkeleton";

export function EventsGrid({
  events,
  isLoading,
}: {
  events: Event[];
  isLoading?: boolean;
}) {
  if (isLoading)
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <EventCardSkeleton key={index} />
        ))}
      </div>
    );
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
