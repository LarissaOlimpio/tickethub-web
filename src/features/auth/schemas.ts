import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Informe seu e-mail")
  .max(254, "O e-mail deve ter no máximo 254 caracteres")
  .pipe(z.email({ error: "E-mail inválido" }));

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Informe sua senha"),
});

export const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome")
    .max(100, "O nome deve ter no máximo 100 caracteres"),
  email: emailSchema,
  password: z
    .string()
    .min(8, "A senha deve ter pelo menos 8 caracteres")
    .max(72, "A senha deve ter no máximo 72 caracteres"),
});

export const forgotPasswordSchema = z.object({ email: emailSchema });
export const acceptInviteSchema = z.object({ password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres").max(72, "A senha deve ter no máximo 72 caracteres") });

export const sessionUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  role: z.enum(["CUSTOMER", "ORGANIZER", "ADMIN"]),
  organizationId: z.string().nullable().optional(),
  organizationName: z.string().nullable().optional(),
});
export const authResponseSchema = z.object({
  token: z.string(),
  expiresAt: z.iso.datetime(),
  user: sessionUserSchema,
});
export const sessionSchema = authResponseSchema;
export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "A senha deve ter pelo menos 8 caracteres")
    .max(72, "A senha deve ter no máximo 72 caracteres"),
});

export const redirectSchema = z
  .string()
  .refine(
    (value) =>
      value.startsWith("/") &&
      !value.startsWith("//") &&
      !value.includes("\\") &&
      !/^[a-z][a-z\d+.-]*:/i.test(value),
    "O destino precisa ser um caminho interno",
  );

export const authSearchSchema = z.object({
  redirect: redirectSchema.optional().catch(undefined),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type SessionUser = z.infer<typeof sessionUserSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
export type Session = AuthResponse;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type Role = SessionUser["role"];
