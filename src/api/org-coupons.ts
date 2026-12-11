import { z } from "zod";
import { apiGet, apiPatch, apiPost, apiPut } from "./http";

const couponSchema = z
  .object({
    id: z.string(),
    code: z.string(),
    discount: z.number().int(),
    validFrom: z.iso.datetime(),
    validUntil: z.iso.datetime(),
    eventId: z.string(),
    maxUses: z.number().int().nullable(),
    usedCount: z.number().int(),
    active: z.boolean(),
  })
  .passthrough();
const couponsPageSchema = z
  .object({
    content: z.array(couponSchema),
    totalElements: z.number().int(),
    totalPages: z.number().int(),
    number: z.number().int(),
    size: z.number().int(),
  })
  .passthrough();
const couponRequestSchema = z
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
function requireCoupon(result: Coupon | void): Coupon {
  if (!result) throw new Error("A resposta da API não incluiu o cupom.");
  return result;
}

export function getEventCoupons(eventId: string, signal?: AbortSignal) {
  return apiGet(
    `/coupon/event/${encodeURIComponent(eventId)}`,
    couponsPageSchema,
    {
      params: { page: 0, size: 50 },
      signal,
      auth: true,
    },
  );
}
export async function createEventCoupon(eventId: string, body: CouponRequest) {
  return requireCoupon(
    await apiPost(
      `/coupon/event/${encodeURIComponent(eventId)}`,
      body,
      couponSchema,
      { auth: true },
    ),
  );
}
export async function updateCoupon(couponId: string, body: CouponRequest) {
  return requireCoupon(
    await apiPut(
      `/coupon/${encodeURIComponent(couponId)}`,
      body,
      couponSchema,
      { auth: true },
    ),
  );
}
export async function setCouponActive(couponId: string, active: boolean) {
  return requireCoupon(
    await apiPatch(
      `/coupon/${encodeURIComponent(couponId)}/active`,
      { active },
      couponSchema,
      { auth: true },
    ),
  );
}
