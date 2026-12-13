import { z } from "zod";
import { apiGet, apiPatch, apiPost, apiPut } from "./http";
import { springPageSchema } from "./schemas";

const couponSchema = z
  .object({
    id: z.string(),
    code: z.string(),
    discount: z.number(),
    validFrom: z.string(),
    validUntil: z.string(),
    eventId: z.string().nullable().optional(),
    maxUses: z.number().int().nullable(),
    usedCount: z.number().int(),
    active: z.boolean(),
  })
  .passthrough();
const couponsPageSchema = springPageSchema(couponSchema).transform(
  ({ content, number, size, totalElements, totalPages, last }) => ({
    items: content,
    page: number,
    size,
    totalElements,
    totalPages,
    last,
  }),
);
export const couponRequestSchema = z
  .object({
    code: z.string().min(3).max(100),
    discount: z.number().int().min(1).max(100),
    validFrom: z.iso.datetime(),
    validUntil: z.iso.datetime(),
    maxUses: z.number().int().min(1).nullable().optional(),
  })
  .passthrough();
export type Coupon = z.infer<typeof couponSchema>;
export type CouponRequest = z.infer<typeof couponRequestSchema>;
export type CouponsPage = z.infer<typeof couponsPageSchema>;
export function requireCoupon(result: Coupon | void): Coupon {
  if (!result) throw new Error("A resposta da API não incluiu o cupom.");
  return result;
}

export function getEventCoupons(eventId: string, signal?: AbortSignal) {
  return apiGet(
    `/coupon/event/${encodeURIComponent(eventId)}`,
    couponsPageSchema,
    {
      params: { page: 0, size: 10 },
      signal,
      auth: true,
    },
  );
}
export async function createEventCoupon(eventId: string, body: CouponRequest) {
  await apiPost(
    `/coupon/event/${encodeURIComponent(eventId)}`,
    body,
    couponSchema,
    {
      auth: true,
    },
  );
}
export async function updateCoupon(couponId: string, body: CouponRequest) {
  await apiPut(`/coupon/${encodeURIComponent(couponId)}`, body, couponSchema, {
    auth: true,
  });
}
export async function setCouponActive(couponId: string, active: boolean) {
  await apiPatch(
    `/coupon/${encodeURIComponent(couponId)}/active`,
    { active },
    couponSchema,
    { auth: true },
  );
}
