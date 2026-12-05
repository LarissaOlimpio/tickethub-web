import { Link } from "@tanstack/react-router";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "@/components/ui/TextField";
import { forgotPasswordSchema } from "../schemas";
import { useRequestPasswordReset } from "../hooks/useRequestPasswordReset";

export function ForgotPasswordForm() {
  const mutation = useRequestPasswordReset();
  const form = useForm<
    z.input<typeof forgotPasswordSchema>,
    unknown,
    z.output<typeof forgotPasswordSchema>
  >({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
    defaultValues: { email: "" },
  });
  const onSubmit = (values: z.output<typeof forgotPasswordSchema>) => {
    if (!mutation.isPending) mutation.mutate(values.email);
  };

  if (mutation.isSuccess)
    return (
      <div className="text-center">
        <div
          aria-hidden="true"
          className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700"
        >
          ✓
        </div>
        <h1 className="mt-5 text-2xl font-bold text-slate-950">
          Confira seu e-mail
        </h1>
        <p role="status" className="mt-3 text-sm leading-6 text-slate-600">
          Se existir uma conta com este e-mail, enviaremos instruções para
          redefinir a senha.
        </p>
        <Link
          to="/login"
          className="mt-6 block w-full rounded-xl bg-violet-700 px-4 py-3 text-center text-base font-bold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
        >
          Voltar para o login
        </Link>
      </div>
    );

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-950">Esqueceu sua senha?</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Informe seu e-mail e enviaremos instruções para redefinir sua senha.
      </p>
      <form
        className="mt-7 space-y-5"
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
      >
        {mutation.error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800"
          >
            Não foi possível enviar as instruções. Tente novamente.
          </p>
        )}
        <TextField
          id="forgot-email"
          label="E-mail"
          type="email"
          autoComplete="email"
          registration={form.register("email")}
          error={form.formState.errors.email?.message}
        />
        <button
          type="submit"
          disabled={mutation.isPending}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-3 text-base font-bold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-wait disabled:opacity-70"
        >
          {mutation.isPending && (
            <LoaderCircle
              aria-hidden="true"
              size={19}
              className="animate-spin"
            />
          )}
          {mutation.isPending ? "Enviando..." : "Enviar instruções"}
        </button>
      </form>
      <Link
        to="/login"
        className="mt-6 block text-center text-sm font-semibold text-violet-700 hover:underline"
      >
        Voltar para o login
      </Link>
    </>
  );
}
