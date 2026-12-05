import { createFileRoute } from "@tanstack/react-router";
import { EventDetails } from "@/features/events/components/EventDetails";

export const Route = createFileRoute("/_public/events/$slug")({
  component: EventDetailsRoute,
});

function EventDetailsRoute() {
  const { slug } = Route.useParams();
  return <EventDetails slug={slug} />;
}
