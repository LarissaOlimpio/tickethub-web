import { createFileRoute } from "@tanstack/react-router";
import { OrganizationsPage } from "@/features/admin-organizations/components/OrganizationsPage";
import { organizationsSearchSchema } from "@/features/admin-organizations/schemas";

export const Route = createFileRoute('/admin/organizations/')({
  validateSearch: organizationsSearchSchema,
  component: OrganizationsPage,
});
