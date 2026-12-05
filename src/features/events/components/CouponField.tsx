import { useState } from "react";

export function CouponField({
  busy,
  appliedCode,
  message,
  isError,
  onApply,
  onRemove,
}: {
  busy: boolean;
  appliedCode: string | null;
  message: string | null;
  isError: boolean;
  onApply: (code: string) => void;
  onRemove: () => void;
}) {
  const [code, setCode] = useState("");
  return (
    <div className="space-y-2">
      <label htmlFor="coupon" className="text-sm font-medium text-slate-700">
        Cupom de desconto
      </label>
      {appliedCode ? (
        <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          <span>{appliedCode} aplicado</span>
          <button
            type="button"
            onClick={onRemove}
            className="font-semibold underline underline-offset-2 focus-visible:outline-2"
          >
            Remover
          </button>
        </div>
      ) : (
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            onApply(code);
          }}
        >
          <input
            id="coupon"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Digite seu cupom"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
          />
          <button
            type="submit"
            disabled={busy || !code.trim()}
            className="rounded-lg border border-violet-700 px-3 py-2 text-sm font-semibold text-violet-800 hover:bg-violet-50 disabled:opacity-50"
          >
            {busy ? "Validando…" : "Aplicar"}
          </button>
        </form>
      )}
      <p
        aria-live="polite"
        className={`min-h-5 text-xs ${isError ? "text-red-700" : "text-emerald-700"}`}
      >
        {message}
      </p>
    </div>
  );
}
