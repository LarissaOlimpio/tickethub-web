import { z } from "zod";
import { sessionUserSchema } from "@/features/auth/schemas";

export function springPageSchema<T extends z.ZodType>(itemSchema: T) {
  return z
    .object({
      content: z.array(itemSchema),
      number: z.number().int(),
      size: z.number().int(),
      totalElements: z.number().int(),
      totalPages: z.number().int(),
      first: z.boolean(),
      last: z.boolean(),
      empty: z.boolean(),
      numberOfElements: z.number().int(),
    })
    .passthrough();
}

export const authResponseSchema = z.object({
  token: z.string(),
  expiresAt: z.iso.datetime(),
  user: sessionUserSchema,
});
export const meSchema = sessionUserSchema;
export const invitationPreviewSchema = z.object({ organizationName: z.string(), inviteeName: z.string(), email: z.string() });
export const problemSchema = z
  .object({
    type: z.string().optional(),
    title: z.string().optional(),
    status: z.number().optional(),
    detail: z.string().optional(),
    instance: z.string().optional(),
    code: z.string().optional(),
    errors: z.record(z.string(), z.string()).optional(),
  })
  .passthrough();

export const couponValidationSchema = z
  .object({
    code: z.string(),
    percentOff: z.number(),
    validUntil: z.iso.datetime(),
  })
  .passthrough();

export const eventCategorySchema = z.enum([
  "MUSIC",
  "TECHNOLOGY",
  "PARTY",
  "FOOD",
]);
export const eventSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  category: eventCategorySchema,
  remote: z.boolean(),
  city: z.string().nullable(),
  venueName: z.string().nullable(),
  startsAt: z.string(),
  minPriceCents: z.number().int(),
  soldOut: z.boolean(),
});
export const eventsPageSchema = z.object({
  items: z.array(eventSummarySchema),
  page: z.number().int(),
  size: z.number().int(),
  totalElements: z.number().int(),
  totalPages: z.number().int(),
  last: z.boolean(),
});
export const eventCitiesSchema = z.array(z.string());
export const eventPublicDetailSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  category: eventCategorySchema,
  remote: z.boolean(),
  status: z.enum(["UPCOMING", "FINISHED"]),
  startsAt: z.string(),
  address: z
    .object({
      venueName: z.string(),
      addressLine: z.string(),
      city: z.string(),
      uf: z.string(),
    })
    .nullable(),
  minPriceCents: z.number().int(),
  soldOut: z.boolean(),
});
