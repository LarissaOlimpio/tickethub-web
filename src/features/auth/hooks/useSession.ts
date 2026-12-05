import { useSyncExternalStore } from "react";
import { clearSession, getSession, subscribe } from "../lib/sessionStore";
import type { Session } from "../types";

export function useSession(): Session | null {
  return useSyncExternalStore(subscribe, getSession, () => null);
}

export function useLogout() {
  return clearSession;
}
