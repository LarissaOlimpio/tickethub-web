import { Link, useRouter, useSearch } from "@tanstack/react-router";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "@/components/ui/TextField";
import { PasswordField } from "@/components/ui/PasswordField";
import { loginSchema } from "../schemas";
import { useLogin } from "../hooks/useLogin";
import { hasAnyRole } from "@/lib/roles";

export function LoginForm() {
  const { redirect } = useSearch({ from: "/_auth/login" });
  const router = useRouter();
  const mutation = useLogin();
  const form = useForm<
    z.input<typeof loginSchema>,
    unknown,
    z.output<typeof loginSchema>
  >({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });
  const onSubmit = (values: z.output<typeof loginSchema>) => {
    if (mutation.isPending) return;
    mutation.mutate(values, {
      onSuccess: (session) => {
        if (redirect) router.history.push(redirect);
        else
          void router.navigate({
            to: hasAnyRole(session.user, ["ORGANIZER", "ADMIN"])
              ? "/org/events"
              : "/",
          });
      },
    });
  };
  const preserveRedirect = redirect ? { redirect } : {};

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-950">Entrar na sua conta</h1>
      <p className="mt-2 text-sm text-slate-600">
        Acesse sua conta para continuar sua experiência.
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
            {mutation.error.message ||
              "Não foi possível entrar. Tente novamente."}
          </p>
        )}
        <TextField
          id="login-email"
          label="E-mail"
          type="email"
          autoComplete="email"
          registration={form.register("email")}
          error={form.formState.errors.email?.message}
        />
        <div>
          <PasswordField
            id="login-password"
            label="Senha"
            autoComplete="current-password"
            registration={form.register("password")}
            error={form.formState.errors.password?.message}
          />
          <Link
            to="/forgot-password"
            className="mt-2 inline-block text-sm font-semibold text-violet-700 underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-violet-700"
          >
            Esqueceu a senha?
          </Link>
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-3 text-base font-bold text-white transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-wait disabled:opacity-70"
        >
          {mutation.isPending && (
            <LoaderCircle
              aria-hidden="true"
              size={19}
              className="animate-spin"
            />
          )}
          {mutation.isPending ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Não tem conta?{" "}
        <Link
          to="/signup"
          search={preserveRedirect}
          className="font-semibold text-violet-700 underline-offset-4 hover:underline"
        >
          Criar conta
        </Link>
      </p>
    </>
  );
}
