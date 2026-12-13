import { authResponseSchema } from "../schemas";
import type { AuthResponse, SessionUser } from "../types";

const SESSION_KEY = "tickethub.session";
const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedSession: AuthResponse | null = null;
const notify = () => listeners.forEach((listener) => listener());

if (typeof window !== "undefined")
  window.addEventListener("storage", (event) => {
    if (event.key === SESSION_KEY || event.key === null) {
      cachedRaw = undefined;
      notify();
    }
  });

function readStoredSession(): AuthResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (raw === cachedRaw) return cachedSession;
    cachedRaw = raw;
    if (!raw) return (cachedSession = null);
    const result = authResponseSchema.safeParse(JSON.parse(raw) as unknown);
    if (!result.success || Date.parse(result.data.expiresAt) <= Date.now()) {
      window.localStorage.removeItem(SESSION_KEY);
      cachedRaw = null;
      return (cachedSession = null);
    }
    return (cachedSession = result.data);
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    cachedRaw = null;
    return (cachedSession = null);
  }
}

export function getSession(): SessionUser | null {
  return readStoredSession()?.user ?? null;
}
// Token storage remains in localStorage until authentication moves to httpOnly cookies.
export function getAccessToken(): string | null {
  return readStoredSession()?.token ?? null;
}
export function setSession(session: AuthResponse): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  cachedRaw = undefined;
  notify();
}
export function updateUser(user: SessionUser): void {
  const session = readStoredSession();
  if (session) setSession({ ...session, user });
}
export function clearSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
  cachedRaw = null;
  cachedSession = null;
  notify();
}
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
