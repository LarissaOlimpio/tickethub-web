import { createFileRoute } from "@tanstack/react-router";
import { OrgEventsPage } from "@/features/org-events/components/OrgEventsPage";

export const Route = createFileRoute("/org/events")({
  component: OrgEventsPage,
});
