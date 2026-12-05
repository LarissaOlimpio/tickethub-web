import type { CouponValidation } from "@/api/types";
import { calculateOrderPricing } from "../lib/pricing";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function OrderSummary({
  priceCents,
  quantity,
  coupon,
}: {
  priceCents: number;
  quantity: number;
  coupon: CouponValidation | null;
}) {
  const pricing = calculateOrderPricing(priceCents, quantity, coupon);
  return (
    <div
      aria-live="polite"
      className="space-y-3 border-t border-slate-200 pt-4 text-sm"
    >
      <div className="flex justify-between text-slate-600">
        <span>Subtotal</span>
        <span>{currency.format(pricing.subtotalCents / 100)}</span>
      </div>
      {coupon && (
        <div className="flex justify-between text-emerald-700">
          <span>Desconto ({coupon.percentOff}%)</span>
          <span>− {currency.format(pricing.discountCents / 100)}</span>
        </div>
      )}
      <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold text-slate-950">
        <span>Total</span>
        <span>{currency.format(pricing.totalCents / 100)}</span>
      </div>
    </div>
  );
}
