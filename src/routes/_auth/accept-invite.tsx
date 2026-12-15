import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { AcceptInviteForm } from "@/features/auth/components/AcceptInviteForm";

const searchSchema = z.object({ token: z.string().min(1).optional().catch(undefined) });

export const Route = createFileRoute('/_auth/accept-invite')({
  validateSearch: searchSchema,
  component: AcceptInviteForm,
})
