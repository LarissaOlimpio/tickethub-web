import { useState } from "react";
import { Link } from "@tanstack/react-router";

export function CouponField({
  busy,
  appliedCode,
  message,
  isError,
  onApply,
  onRemove,
  onCodeChange,
  loginRedirect,
}: {
  busy: boolean;
  appliedCode: string | null;
  message: string | null;
  isError: boolean;
  onApply: (code: string) => void;
  onRemove: () => void;
  onCodeChange: (code: string) => void;
  loginRedirect: string;
}) {
  const [code, setCode] = useState("");
  const hasAppliedCode = appliedCode !== null && code.trim() === appliedCode;

  return (
    <div className="space-y-2">
      <label htmlFor="coupon" className="text-sm font-medium text-slate-700">
        Cupom de desconto
      </label>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          onApply(code.trim());
        }}
      >
        <input
          id="coupon"
          value={code}
          onChange={(event) => {
            const nextCode = event.target.value;
            setCode(nextCode);
            onCodeChange(nextCode);
          }}
          placeholder="Digite seu cupom"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-200"
        />
        <button
          type="submit"
          disabled={busy || !code.trim() || hasAppliedCode}
          className="rounded-lg border border-violet-700 px-3 py-2 text-sm font-semibold text-violet-800 hover:bg-violet-50 disabled:opacity-50"
        >
          {busy ? "Validando..." : hasAppliedCode ? "Aplicado" : "Aplicar"}
        </button>
        {appliedCode && (
          <button
            type="button"
            onClick={() => {
              setCode("");
              onCodeChange("");
              onRemove();
            }}
            className="text-sm font-semibold underline"
          >
            Remover
          </button>
        )}
      </form>
      <p
        aria-live="polite"
        className={`min-h-5 text-xs ${isError ? "text-red-700" : "text-emerald-700"}`}
      >
        {message}
        {loginRedirect && message?.startsWith("Entre na sua conta") && (
          <>
            {" "}
            <Link
              to="/login"
              search={{ redirect: loginRedirect }}
              className="font-semibold underline"
            >
              Entrar
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
