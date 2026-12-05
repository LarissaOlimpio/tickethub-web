import { createFileRoute } from "@tanstack/react-router";
import { authSearchSchema } from "@/features/auth/schemas";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const Route = createFileRoute("/_auth/login")({
  validateSearch: (search) => authSearchSchema.parse(search),
  component: LoginForm,
});
