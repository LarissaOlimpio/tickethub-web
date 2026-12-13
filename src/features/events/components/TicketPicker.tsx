import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ApiError } from "@/api/http";
import type { CouponValidation, EventDetail, TicketBatch } from "@/api/types";
import { getErrorMessage } from "@/lib/errors";
import { useSession } from "@/features/auth/hooks/useSession";
import { useValidateCoupon } from "../hooks/useValidateCoupon";
import { BatchOption } from "./BatchOption";
import { CouponField } from "./CouponField";
import { OrderSummary } from "./OrderSummary";
import { QuantityStepper } from "./QuantityStepper";

export function TicketPicker({
  event,
  disabled = false,
}: {
  event: EventDetail;
  disabled?: boolean;
}) {
  const session = useSession();
  const availableBatches = event.batches.filter((batch) => !batch.soldOut);
  const [selectedBatch, setSelectedBatch] = useState<TicketBatch | null>(
    () => availableBatches[0] ?? null,
  );
  const [quantity, setQuantity] = useState(1);
  const [coupon, setCoupon] = useState<CouponValidation | null>(null);
  const [loginRequired, setLoginRequired] = useState(false);
  const [showPaymentNotice, setShowPaymentNotice] = useState(false);
  const couponMutation = useValidateCoupon();
  const couponError =
    couponMutation.error instanceof ApiError &&
    couponMutation.error.status === 401
      ? null
      : couponMutation.error
        ? getErrorMessage(couponMutation.error)
        : null;
  const soldOut = disabled || event.soldOut || availableBatches.length === 0;
  const maxQuantity = selectedBatch ? Math.min(selectedBatch.remaining, 6) : 1;
  const clearCoupon = () => {
    setCoupon(null);
    setLoginRequired(false);
    couponMutation.reset();
  };
  const changeBatch = (batch: TicketBatch) => {
    setSelectedBatch(batch);
    setQuantity(1);
    clearCoupon();
  };
  const applyCoupon = (code: string) => {
    if (!session) {
      setLoginRequired(true);
      couponMutation.reset();
      return;
    }
    setLoginRequired(false);
    couponMutation.mutate(
      { eventId: event.id, code: code.trim() },
      {
        onSuccess: (result) => setCoupon(result),
        onError: (error) => {
          if (error instanceof ApiError && error.status === 401)
            setLoginRequired(true);
        },
      },
    );
  };
  const couponMessage = loginRequired
    ? "Entre na sua conta para aplicar um cupom."
    : coupon
      ? `Cupom ${coupon.code} aplicado: ${coupon.percentOff}% de desconto`
      : couponError;

  return (
    <aside
      aria-labelledby="ticket-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6 lg:sticky lg:top-24"
    >
      <h2 id="ticket-heading" className="text-xl font-bold text-slate-950">
        Ingressos
      </h2>
      {soldOut ? (
        <p className="mt-5 rounded-xl bg-slate-100 p-4 text-center font-semibold text-slate-700">
          Evento esgotado
        </p>
      ) : (
        <div className="mt-5 space-y-5">
          <div className="space-y-3">
            {event.batches.map((batch) => (
              <BatchOption
                key={batch.id}
                batch={batch}
                selected={selectedBatch?.id === batch.id}
                onSelect={() => changeBatch(batch)}
              />
            ))}
          </div>
          {selectedBatch && (
            <QuantityStepper
              value={quantity}
              maximum={maxQuantity}
              onChange={(nextQuantity) => {
                setQuantity(nextQuantity);
                clearCoupon();
              }}
            />
          )}
          <CouponField
            key={event.id}
            busy={couponMutation.isPending}
            appliedCode={coupon?.code ?? null}
            message={couponMessage}
            isError={Boolean(couponError) || loginRequired}
            onApply={applyCoupon}
            onRemove={clearCoupon}
            onCodeChange={(code) => {
              setLoginRequired(false);
              if (coupon && code.trim() !== coupon.code) setCoupon(null);
              couponMutation.reset();
            }}
            loginRedirect={`/events/${event.slug}`}
          />
          {selectedBatch && (
            <OrderSummary
              priceCents={selectedBatch.priceCents}
              quantity={quantity}
              coupon={coupon}
            />
          )}
          {session ? (
            <>
              <button
                type="button"
                onClick={() => setShowPaymentNotice(true)}
                className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-bold text-white hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Pagar com Pix
              </button>
              {showPaymentNotice && (
                <p
                  role="status"
                  className="mt-3 text-center text-sm text-slate-600"
                >
                  O pagamento será implementado na próxima etapa
                </p>
              )}
            </>
          ) : (
            <Link
              to="/login"
              search={{ redirect: `/events/${event.slug}` }}
              className="block w-full rounded-xl bg-violet-700 px-4 py-3 text-center font-bold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
            >
              Entrar para comprar
            </Link>
          )}
        </div>
      )}
      <p className="mt-4 text-center text-xs text-slate-500">
        Pagamento em ambiente de teste (sandbox)
      </p>
    </aside>
  );
}
