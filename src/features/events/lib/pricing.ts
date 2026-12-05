import type { CouponValidation } from "@/api/types";

export interface OrderPricing {
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
}

export function calculateOrderPricing(
  priceCents: number,
  quantity: number,
  coupon: CouponValidation | null,
): OrderPricing {
  const subtotalCents = priceCents * quantity;
  const discountCents = coupon
    ? Math.round((subtotalCents * coupon.percentOff) / 100)
    : 0;
  return {
    subtotalCents,
    discountCents,
    totalCents: subtotalCents - discountCents,
  };
}
