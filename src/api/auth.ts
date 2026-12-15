import { apiGet, apiPost } from "./http";
import { authResponseSchema, invitationPreviewSchema, meSchema } from "./schemas";
import type {
  AuthResponse,
  LoginInput,
  SignupInput,
  SessionUser,
} from "@/features/auth/types";

export const login = (input: LoginInput) =>
  apiPost("/auth/login", input, authResponseSchema) as Promise<AuthResponse>;

export const register = (input: SignupInput) =>
  apiPost("/auth/register", input, authResponseSchema) as Promise<AuthResponse>;

export async function requestPasswordReset(email: string): Promise<void> {
  await apiPost("/auth/forgot-password", { email }, null);
}

export async function resetPassword(input: {
  token: string;
  newPassword: string;
}): Promise<void> {
  await apiPost("/auth/reset-password", input, null);
}

export const getMe = () =>
  apiGet("/auth/me", meSchema, { auth: true }) as Promise<SessionUser>;

export const previewInvitation = (token: string) => apiPost("/auth/invitations/preview", { token }, invitationPreviewSchema) as Promise<{ organizationName: string; inviteeName: string; email: string }>;
export const acceptInvitation = (input: { token: string; password: string }) => apiPost("/auth/accept-invite", input, authResponseSchema) as Promise<AuthResponse>;
