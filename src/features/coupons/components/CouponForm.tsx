import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { TextField } from "@/components/ui/TextField";
import { ApiError } from "@/api/http";
import { getErrorMessage } from "@/lib/errors";
import type { Coupon, CouponRequest } from "@/api/org-coupons";
import { useSaveCoupon } from "../hooks/useEventCoupons";

const localValue = (date: string) => {
  const value = new Date(date);
  return new Date(value.getTime() - value.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 16);
};
const toIso = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString();
};

function formSchema(usedCount: number) {
  return z
    .object({
      code: z
        .string()
        .trim()
        .min(3, "Informe ao menos 3 caracteres")
        .max(100, "Use no máximo 100 caracteres")
        .transform((value) => value.toUpperCase()),
      discount: z
        .string()
        .regex(/^\d+$/, "Informe um percentual inteiro")
        .transform(Number)
        .pipe(
          z
            .number()
            .int()
            .min(1, "O desconto mínimo é 1%")
            .max(100, "O desconto máximo é 100%"),
        ),
      validFrom: z.string().min(1, "Informe a data inicial"),
      validUntil: z.string().min(1, "Informe a data final"),
      maxUses: z.string(),
    })
    .superRefine((values, context) => {
      const from = new Date(values.validFrom).getTime();
      const until = new Date(values.validUntil).getTime();
      if (!Number.isFinite(from))
        context.addIssue({
          code: "custom",
          path: ["validFrom"],
          message: "Informe uma data válida",
        });
      if (!Number.isFinite(until) || until <= Date.now())
        context.addIssue({
          code: "custom",
          path: ["validUntil"],
          message: "A data final deve estar no futuro",
        });
      else if (Number.isFinite(from) && until <= from)
        context.addIssue({
          code: "custom",
          path: ["validUntil"],
          message: "A data final deve ser posterior à data inicial",
        });
      if (values.maxUses.trim()) {
        const maxUses = Number(values.maxUses);
        if (!Number.isInteger(maxUses) || maxUses < 1)
          context.addIssue({
            code: "custom",
            path: ["maxUses"],
            message: "Informe um limite inteiro maior que zero",
          });
        else if (maxUses < usedCount)
          context.addIssue({
            code: "custom",
            path: ["maxUses"],
            message: `O limite não pode ser menor que ${usedCount} usos já realizados`,
          });
      }
    })
    .transform(
      (values): CouponRequest => ({
        code: values.code,
        discount: values.discount,
        validFrom: toIso(values.validFrom),
        validUntil: toIso(values.validUntil),
        maxUses: values.maxUses.trim() ? Number(values.maxUses) : null,
      }),
    );
}

type FormValues = {
  code: string;
  discount: string;
  validFrom: string;
  validUntil: string;
  maxUses: string;
};

export function CouponForm({
  eventId,
  coupon,
  onCancel,
  onSaved,
}: {
  eventId: string;
  coupon: Coupon | null;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const schema = formSchema(coupon?.usedCount ?? 0);
  const mutation = useSaveCoupon(eventId);
  const resetMutation = mutation.reset;
  useEffect(() => {
    resetMutation();
  }, [eventId, coupon?.id, resetMutation]);
  const form = useForm<FormValues, unknown, CouponRequest>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      code: coupon?.code ?? "",
      discount: String(coupon?.discount ?? ""),
      validFrom: coupon ? localValue(coupon.validFrom) : "",
      validUntil: coupon ? localValue(coupon.validUntil) : "",
      maxUses: coupon?.maxUses == null ? "" : String(coupon.maxUses),
    },
  });
  const submit = (body: CouponRequest) => {
    mutation.reset();
    mutation.mutate(
      { couponId: coupon?.id, body },
      {
        onSuccess: onSaved,
        onError: (error) => {
          if (error instanceof ApiError && error.status === 409) {
            form.setError("code", {
              message: "Este código de cupom já está em uso.",
            });
            return;
          }
          if (error instanceof ApiError && error.fieldErrors) {
            for (const field of [
              "code",
              "discount",
              "validFrom",
              "validUntil",
              "maxUses",
            ] as const) {
              if (error.fieldErrors[field])
                form.setError(field, { message: error.fieldErrors[field] });
            }
          }
        },
      },
    );
  };

  return (
    <form noValidate onSubmit={form.handleSubmit(submit)} className="space-y-5">
      {mutation.error &&
        !(
          mutation.error instanceof ApiError && mutation.error.status === 409
        ) && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {mutation.error instanceof ApiError && mutation.error.code === "ORGANIZATION_NOT_APPROVED" ? "Esta empresa ainda não foi aprovada." : getErrorMessage(mutation.error)}
          </p>
        )}
      <TextField
        id="coupon-code"
        label="Código"
        autoComplete="off"
        registration={form.register("code")}
        error={form.formState.errors.code?.message}
      />
      <TextField
        id="coupon-discount"
        label="Desconto (%)"
        type="number"
        min={1}
        max={100}
        step={1}
        registration={form.register("discount")}
        error={form.formState.errors.discount?.message}
      />
      <TextField
        id="coupon-valid-from"
        label="Válido a partir de"
        type="datetime-local"
        registration={form.register("validFrom")}
        error={form.formState.errors.validFrom?.message}
      />
      <TextField
        id="coupon-valid-until"
        label="Válido até"
        type="datetime-local"
        registration={form.register("validUntil")}
        error={form.formState.errors.validUntil?.message}
      />
      <TextField
        id="coupon-max-uses"
        label="Limite de usos"
        type="number"
        min={1}
        step={1}
        helperText="Deixe em branco para usos ilimitados."
        registration={form.register("maxUses")}
        error={form.formState.errors.maxUses?.message}
      />
      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={() => {
            mutation.reset();
            onCancel();
          }}
          className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
        >
          Voltar
        </button>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800 disabled:opacity-60"
        >
          {mutation.isPending ? "Salvando..." : "Salvar cupom"}
        </button>
      </div>
    </form>
  );
}
