import { z } from "zod";
import { springPageSchema } from "@/api/schemas";

const organizerEventSchema = z
  .object({
    id: z.string(),
    title: z.string(),
    slug: z.string(),
    category: z.enum(["MUSIC", "TECHNOLOGY", "PARTY", "FOOD"]),
    remote: z.boolean(),
    date: z.string(),
    publicationStatus: z.enum(["DRAFT", "PUBLISHED"]),
    organizationId: z.string(),
    address: z
      .object({
        city: z.string(),
        uf: z.string(),
        venueName: z.string(),
        addressLine: z.string(),
      })
      .nullable(),
  })
  .passthrough();

export const organizerEventsPageSchema = springPageSchema(organizerEventSchema);

export type OrganizerEvent = z.infer<typeof organizerEventSchema>;
export type OrganizerEventsPage = z.infer<typeof organizerEventsPageSchema>;
