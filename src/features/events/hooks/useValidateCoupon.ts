import { useMutation } from "@tanstack/react-query";
import { validateCoupon } from "@/api/coupons";

export function useValidateCoupon() {
  return useMutation({ mutationFn: validateCoupon, retry: false });
}
