import { z } from "zod";

export const organizationsSearchSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional().catch(undefined),
  q: z.string().optional().catch(undefined),
  page: z.number().int().nonnegative().default(0).catch(0),
});
