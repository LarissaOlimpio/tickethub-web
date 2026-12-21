import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { getSession } from "@/features/auth/lib/sessionStore";
import { getHomeForRole } from "@/lib/roles";

export const Route = createFileRoute("/_auth")({
  beforeLoad: ({ location }) => {
    const session = getSession();
    if (session && location.pathname !== "/accept-invite") throw redirect({ to: getHomeForRole(session.role) });
  },
  component: AuthLayout,
});
