import { Link, useSearch } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PasswordField } from "@/components/ui/PasswordField";
import { getErrorMessage } from "@/lib/errors";
import { ApiError } from "@/api/http";
import { resetPasswordSchema } from "../schemas";
import { useResetPassword } from "../hooks/useRequestPasswordReset";
export function ResetPasswordForm() {
  const { token } = useSearch({ from: "/_auth/reset-password" });
  const mutation = useResetPassword();
  const form = useForm<
    z.input<typeof resetPasswordSchema>,
    unknown,
    z.output<typeof resetPasswordSchema>
  >({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onTouched",
    defaultValues: { password: "" },
  });
  const invalid =
    mutation.error instanceof ApiError &&
    (mutation.error.status === 400 || mutation.error.code === "INVALID_TOKEN");
  if (!token || invalid)
    return (
      <div className="text-center">
        <p role="alert" className="text-sm text-red-700">
          Este link é inválido ou expirou
        </p>
        <Link
          to="/forgot-password"
          className="mt-6 block rounded-xl bg-violet-700 px-4 py-3 font-bold text-white"
        >
          Solicitar novo link
        </Link>
      </div>
    );
  if (mutation.isSuccess)
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-950">
          Senha alterada com sucesso
        </h1>
        <Link
          to="/login"
          className="mt-6 block rounded-xl bg-violet-700 px-4 py-3 font-bold text-white"
        >
          Ir para o login
        </Link>
      </div>
    );
  return (
    <>
      <h1 className="text-2xl font-bold text-slate-950">Redefinir senha</h1>
      <form
        className="mt-7 space-y-5"
        noValidate
        onSubmit={form.handleSubmit(({ password }) =>
          mutation.mutate({ token, newPassword: password }),
        )}
      >
        {mutation.error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-800"
          >
            {getErrorMessage(mutation.error)}
          </p>
        )}
        <PasswordField
          id="reset-password"
          label="Nova senha"
          autoComplete="new-password"
          helperText="Mínimo de 8 caracteres"
          registration={form.register("password")}
          error={form.formState.errors.password?.message}
        />
        <button
          disabled={mutation.isPending}
          className="w-full rounded-xl bg-violet-700 px-4 py-3 font-bold text-white disabled:opacity-70"
        >
          {mutation.isPending ? "Redefinindo..." : "Redefinir senha"}
        </button>
      </form>
    </>
  );
}
