import { z } from "zod";
import type {
  AuthResponse,
  LoginInput,
  SignupInput,
  SessionUser,
} from "@/features/auth/types";
import { seedUsers, type MockUser } from "@/mocks/users";
const key = "tickethub.users";
const userSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
  role: z.enum(["CUSTOMER", "ORGANIZER", "ADMIN"]),
});
const usersSchema = z.array(userSchema);
const wait = () => new Promise((resolve) => setTimeout(resolve, 300));
const normalized = (email: string) => email.trim().toLocaleLowerCase("pt-BR");
function registered(): MockUser[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = usersSchema.safeParse(JSON.parse(raw) as unknown);
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}
function auth(user: MockUser): AuthResponse {
  const sessionUser: SessionUser = {
    id: user.email,
    name: user.name,
    email: user.email,
    role: user.role,
  };
  return {
    user: sessionUser,
    token: `mock-${crypto.randomUUID()}`,
    expiresAt: new Date(Date.now() + 7200000).toISOString(),
  };
}
export async function login(input: LoginInput): Promise<AuthResponse> {
  await wait();
  const user = [...seedUsers, ...registered()].find(
    (item) =>
      normalized(item.email) === normalized(input.email) &&
      item.password === input.password,
  );
  if (!user)
    throw Object.assign(new Error(), {
      code: "INVALID_CREDENTIALS",
      status: 401,
    });
  return auth(user);
}
export async function register(input: SignupInput): Promise<AuthResponse> {
  await wait();
  const users = [...seedUsers, ...registered()];
  const email = normalized(input.email);
  if (users.some((user) => normalized(user.email) === email))
    throw Object.assign(new Error(), {
      code: "EMAIL_ALREADY_EXISTS",
      status: 409,
    });
  const user: MockUser = {
    name: input.name.trim(),
    email,
    password: input.password,
    role: "CUSTOMER",
  };
  localStorage.setItem(key, JSON.stringify([...registered(), user]));
  return auth(user);
}
export async function requestPasswordReset(_email: string): Promise<void> {
  void _email;
  await wait();
}
export async function resetPassword(input: {
  token: string;
  newPassword: string;
}): Promise<void> {
  await wait();
  if (input.token === "invalid")
    throw Object.assign(new Error(), { code: "INVALID_TOKEN", status: 400 });
}
export async function getMe(): Promise<SessionUser> {
  await wait();
  const raw = localStorage.getItem("tickethub.session");
  if (!raw)
    throw Object.assign(new Error(), { code: "UNAUTHORIZED", status: 401 });
  return (JSON.parse(raw) as AuthResponse).user;
}
