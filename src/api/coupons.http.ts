import { couponValidationSchema } from "./schemas";
import { ApiError, apiPost } from "./http";
import type { CouponValidation } from "./types";
import type { ValidateCouponInput } from "./coupons";

export async function validateCoupon({
  eventId,
  code,
}: ValidateCouponInput): Promise<CouponValidation> {
  const result = await apiPost(
    "checkout/coupons/validate",
    { eventId, code: code.trim() },
    couponValidationSchema,
    { auth: true },
  );
  if (!result)
    throw new ApiError(200, "Invalid API response", "INVALID_RESPONSE");
  return result;
}
