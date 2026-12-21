import { createFileRoute } from "@tanstack/react-router";
import { OrganizationDetailPage } from "@/features/admin-organizations/components/OrganizationDetailPage";

export const Route = createFileRoute('/admin/organizations/$organizationId')({
  component: RouteComponent,
});

function RouteComponent() {
  const { organizationId } = Route.useParams();
  return <OrganizationDetailPage organizationId={organizationId} />;
}
