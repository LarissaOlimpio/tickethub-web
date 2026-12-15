import { createFileRoute } from "@tanstack/react-router";
import { OrganizerLanding } from "@/features/org-onboarding/components/OrganizerLanding";

export const Route = createFileRoute('/_public/for-organizers')({
  component: OrganizerLanding,
})
