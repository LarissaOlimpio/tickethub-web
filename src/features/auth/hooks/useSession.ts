import { useSyncExternalStore } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe } from "@/api/auth";
import { clearSession, getSession, subscribe } from "../lib/sessionStore";
import type { SessionUser } from "../types";

export function useSession(): SessionUser | null {
  return useSyncExternalStore(subscribe, getSession, () => null);
}

export function useLogout() {
  const client = useQueryClient();
  return () => {
    clearSession();
    client.removeQueries({ queryKey: ["auth"] });
  };
}

export function useMe(enabled = true) {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: getMe,
    enabled,
    refetchOnWindowFocus: false,
    retry: false,
  });
}
