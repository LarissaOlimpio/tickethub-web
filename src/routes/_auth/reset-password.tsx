import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";

const searchSchema = z.object({
  token: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/_auth/reset-password")({
  validateSearch: (search) => searchSchema.parse(search),
  component: ResetPasswordForm,
});
