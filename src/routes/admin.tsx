import { createFileRoute } from "@tanstack/react-router";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { requireRole } from "@/lib/roles";

export const Route = createFileRoute('/admin')({
  beforeLoad: ({ location }) => requireRole(["ADMIN"], location.href),
  component: AdminLayout,
});
