import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Pencil, Plus, TicketCheck, X } from "lucide-react";
import type { Coupon } from "@/api/org-coupons";
import { getErrorMessage } from "@/lib/errors";
import { useEventCoupons, useToggleCoupon } from "../hooks/useEventCoupons";
import { CouponForm } from "./CouponForm";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});

export function CouponsModal({
  eventId,
  eventTitle,
  onClose,
}: {
  eventId: string;
  eventTitle: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [showForm, setShowForm] = useState(false);
  const query = useEventCoupons(eventId, true);
  const toggle = useToggleCoupon(eventId);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => {
    dialogRef.current?.close();
    onClose();
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="coupons-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/50"
    >
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-7">
        <div className="min-w-0">
          <h2
            id="coupons-title"
            className="text-2xl font-extrabold tracking-tight"
          >
            Cupons
          </h2>
          <p className="mt-1 truncate text-slate-600">{eventTitle}</p>
        </div>
        <button
          type="button"
          autoFocus
          onClick={close}
          aria-label="Fechar cupons"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-violet-700"
        >
          <X aria-hidden="true" size={20} />
        </button>
      </div>
      <div className="max-h-[calc(90dvh-5.5rem)] overflow-y-auto p-5 sm:p-7">
        {showForm ? (
          <>
            <div className="mb-5 flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold">
                {editing ? "Editar cupom" : "Novo cupom"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditing(null);
                }}
                className="rounded-lg border border-slate-300 px-3 py-2 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Voltar
              </button>
            </div>
            <CouponForm
              eventId={eventId}
              coupon={editing}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
              onSaved={() => {
                setShowForm(false);
                setEditing(null);
              }}
            />
          </>
        ) : (
          <>
            <div className="mb-5 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setShowForm(true);
                }}
                className="flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
              >
                <Plus aria-hidden="true" size={18} /> Novo cupom
              </button>
            </div>
            {query.isPending ? (
              <div
                role="status"
                aria-label="Carregando cupons"
                className="space-y-3"
              >
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="h-28 animate-pulse rounded-2xl bg-slate-100"
                  />
                ))}
              </div>
            ) : query.isError ? (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-800"
              >
                <p>{getErrorMessage(query.error)}</p>
                <button
                  type="button"
                  onClick={() => void query.refetch()}
                  className="mt-3 font-semibold underline"
                >
                  Tentar novamente
                </button>
              </div>
            ) : query.data.content.length === 0 ? (
              <p className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-12 text-center text-slate-600">
                Nenhum cupom neste evento
              </p>
            ) : (
              <ul className="space-y-3">
                {query.data.content.map((coupon) => (
                  <li
                    key={coupon.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="flex items-center gap-2 font-bold text-slate-950">
                          <TicketCheck
                            aria-hidden="true"
                            size={18}
                            className="text-violet-700"
                          />
                          {coupon.code}
                        </p>
                        <p className="mt-1 font-semibold text-violet-800">
                          {coupon.discount}% de desconto
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${coupon.active ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-700"}`}
                      >
                        {coupon.active ? "Ativo" : "Inativo"}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">
                      {dateFormatter.format(new Date(coupon.validFrom))} –{" "}
                      {dateFormatter.format(new Date(coupon.validUntil))}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Usos: {coupon.usedCount}/{coupon.maxUses ?? "∞"}
                    </p>
                    {toggle.error && (
                      <p role="alert" className="mt-2 text-sm text-red-700">
                        {getErrorMessage(toggle.error)}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(coupon);
                          setShowForm(true);
                        }}
                        className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Pencil aria-hidden="true" size={16} />
                        Editar
                      </button>
                      <button
                        type="button"
                        disabled={toggle.isPending}
                        onClick={() =>
                          toggle.mutate({
                            couponId: coupon.id,
                            active: !coupon.active,
                          })
                        }
                        className="rounded-lg border border-violet-700 px-3 py-2 text-sm font-semibold text-violet-800 hover:bg-violet-50 disabled:opacity-50"
                      >
                        {coupon.active ? "Desativar" : "Ativar"}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
