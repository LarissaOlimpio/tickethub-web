import type { CouponValidation } from "./types";

export class CouponError extends Error {
  constructor() {
    super("Cupom inválido ou expirado");
    this.name = "CouponError";
  }
}

export async function validateCoupon(code: string): Promise<CouponValidation> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (code.trim().toLocaleUpperCase("pt-BR") !== "CUPOM10")
    throw new CouponError();
  return { code: "CUPOM10", percentOff: 10 };
}
