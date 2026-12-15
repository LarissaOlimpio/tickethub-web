import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { getSession } from "@/features/auth/lib/sessionStore";

export const Route = createFileRoute("/_auth")({
  beforeLoad: ({ location }) => {
    if (getSession() && location.pathname !== "/accept-invite") throw redirect({ to: "/" });
  },
  component: AuthLayout,
});
