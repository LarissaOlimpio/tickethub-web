import { createFileRoute } from "@tanstack/react-router";
import { OrgLayout } from "@/components/layout/OrgLayout";
import { requireRole } from "@/lib/roles";

export const Route = createFileRoute("/org")({
  beforeLoad: ({ location }) =>
    requireRole(["ORGANIZER", "ADMIN"], location.href),
  component: OrgLayout,
});
