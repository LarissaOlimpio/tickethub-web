import { createFileRoute } from "@tanstack/react-router";
import { authSearchSchema } from "@/features/auth/schemas";
import { SignupForm } from "@/features/auth/components/SignupForm";

export const Route = createFileRoute("/_auth/signup")({
  validateSearch: (search) => authSearchSchema.parse(search),
  component: SignupForm,
});
