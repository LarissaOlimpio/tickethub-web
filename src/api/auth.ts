import { z } from "zod";
import type { Session } from "@/features/auth/types";
import { seedUsers, type MockUser } from "@/mocks/users";

const USER_STORAGE_KEY = "tickethub.users";
const userSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
  role: z.enum(["CUSTOMER", "ORGANIZER", "ADMIN"]),
});
const usersSchema = z.array(userSchema);

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthError";
  }
}

const delay = () => new Promise((resolve) => setTimeout(resolve, 300));
const normalizeEmail = (email: string) =>
  email.trim().toLocaleLowerCase("pt-BR");

function getRegisteredUsers(): MockUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    const result = usersSchema.safeParse(parsed);
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

function createSession(user: MockUser): Session {
  return { name: user.name, email: user.email, role: user.role };
}

export async function login(credentials: {
  email: string;
  password: string;
}): Promise<Session> {
  await delay();
  const email = normalizeEmail(credentials.email);
  const user = [...seedUsers, ...getRegisteredUsers()].find(
    (candidate) =>
      normalizeEmail(candidate.email) === email &&
      candidate.password === credentials.password,
  );
  if (!user) throw new AuthError("E-mail ou senha incorretos");
  return createSession(user);
}

export async function register(details: {
  name: string;
  email: string;
  password: string;
}): Promise<Session> {
  await delay();
  const email = normalizeEmail(details.email);
  const allUsers = [...seedUsers, ...getRegisteredUsers()];
  if (allUsers.some((user) => normalizeEmail(user.email) === email))
    throw new AuthError("Já existe uma conta com este e-mail");
  const user: MockUser = {
    name: details.name.trim(),
    email,
    password: details.password,
    role: "CUSTOMER",
  };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify([...getRegisteredUsers(), user]),
    );
  }
  return createSession(user);
}

export async function requestPasswordReset(_email: string): Promise<void> {
  void _email;
  await delay();
}
