import { ApiError } from "./http";
import type { CouponValidation } from "./types";
import type { ValidateCouponInput } from "./coupons";

export async function validateCoupon({
  code,
}: ValidateCouponInput): Promise<CouponValidation> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const trimmedCode = code.trim();
  if (trimmedCode.toLocaleUpperCase("pt-BR") !== "CUPOM10")
    throw new ApiError(422, "", "COUPON_INVALID");
  return {
    code: trimmedCode,
    percentOff: 10,
    validUntil: "2030-01-01T00:00:00Z",
  };
}
