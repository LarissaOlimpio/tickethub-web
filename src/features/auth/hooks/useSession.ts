import { useSyncExternalStore } from "react";
import type { Session, SessionRole } from "../types";

const roles: SessionRole[] = ["CUSTOMER", "ORGANIZER", "ADMIN"];

function isSession(value: unknown): value is Session {
  if (
    typeof value !== "object" ||
    value === null ||
    !("name" in value) ||
    !("role" in value)
  )
    return false;
  return (
    typeof value.name === "string" && roles.some((role) => role === value.role)
  );
}

function readSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const value: unknown = JSON.parse(
      window.localStorage.getItem("tickethub.session") ?? "null",
    );
    return isSession(value) ? value : null;
  } catch {
    return null;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("tickethub-session-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("tickethub-session-change", callback);
  };
}

export function useSession(): Session | null {
  return useSyncExternalStore(subscribe, readSession, () => null);
}
