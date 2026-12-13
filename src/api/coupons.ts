import * as http from "./coupons.http";
import * as mock from "./coupons.mock";
import type { CouponValidation } from "./types";

export type ValidateCouponInput = { eventId: string; code: string };

const useMocks = import.meta.env.VITE_USE_MOCKS === "true";

export function validateCoupon({
  eventId,
  code,
}: ValidateCouponInput): Promise<CouponValidation> {
  const input = { eventId, code: code.trim() };
  return useMocks ? mock.validateCoupon(input) : http.validateCoupon(input);
}
