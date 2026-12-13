import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createEventCoupon,
  getEventCoupons,
  setCouponActive,
  updateCoupon,
  type CouponRequest,
} from "@/api/org-coupons";
import { ApiError } from "@/api/http";

export const eventCouponsKey = (eventId: string) =>
  ["org-event-coupons", eventId] as const;
export function useEventCoupons(eventId: string, enabled: boolean) {
  return useQuery({
    queryKey: eventCouponsKey(eventId),
    queryFn: ({ signal }) => getEventCoupons(eventId, signal),
    enabled,
    retry: (failureCount, error) =>
      failureCount < 2 &&
      error instanceof ApiError &&
      error.code !== "INVALID_RESPONSE" &&
      (error.status === 0 || error.status >= 500),
  });
}
export function useSaveCoupon(eventId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({
      couponId,
      body,
    }: {
      couponId?: string;
      body: CouponRequest;
    }) =>
      couponId
        ? updateCoupon(couponId, body)
        : createEventCoupon(eventId, body),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: eventCouponsKey(eventId) }),
  });
}
export function useToggleCoupon(eventId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ couponId, active }: { couponId: string; active: boolean }) =>
      setCouponActive(couponId, active),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: eventCouponsKey(eventId) }),
  });
}
