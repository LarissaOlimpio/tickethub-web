import { z } from "zod";
import { emailSchema } from "@/features/auth/schemas";

export const organizationRequestSchema = z.object({
  companyName: z.string().trim().min(2, "Informe o nome da empresa").max(120, "O nome deve ter no máximo 120 caracteres"),
  contactName: z.string().trim().min(2, "Informe o nome do responsável").max(100, "O nome deve ter no máximo 100 caracteres"),
  contactEmail: emailSchema,
});
