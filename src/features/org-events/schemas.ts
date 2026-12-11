import { z } from "zod";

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

export const organizerEventsPageSchema = z
  .object({
    content: z.array(organizerEventSchema),
    totalElements: z.number().int(),
    totalPages: z.number().int(),
    number: z.number().int(),
    size: z.number().int(),
  })
  .passthrough();

export type OrganizerEvent = z.infer<typeof organizerEventSchema>;
export type OrganizerEventsPage = z.infer<typeof organizerEventsPageSchema>;
