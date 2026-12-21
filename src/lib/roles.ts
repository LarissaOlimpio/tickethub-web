import { redirect } from "@tanstack/react-router";
import type { Role, SessionUser } from "@/features/auth/types";
import { getSession } from "@/features/auth/lib/sessionStore";

export function hasAnyRole(
  user: SessionUser | null | undefined,
  roles: Role[],
): boolean {
  return Boolean(user && roles.includes(user.role));
}

export function getHomeForRole(role: Role): "/" | "/org/events" | "/admin/organizations" {
  if (role === "ADMIN") return "/admin/organizations";
  if (role === "ORGANIZER") return "/org/events";
  return "/";
}

export function requireRole(allowedRoles: Role[], currentPath: string): void {
  const session = getSession();
  if (!session)
    throw redirect({ to: "/login", search: { redirect: currentPath } });
  if (!hasAnyRole(session, allowedRoles)) throw redirect({ to: "/" });
}
