import { Link, useRouter, useSearch } from "@tanstack/react-router";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "@/components/ui/TextField";
import { PasswordField } from "@/components/ui/PasswordField";
import { signupSchema } from "../schemas";
import { useRegister } from "../hooks/useRegister";
import { ApiError } from "@/api/http";
import { getErrorMessage } from "@/lib/errors";
import { getHomeForRole } from "@/lib/roles";

export function SignupForm() {
  const { redirect } = useSearch({ from: "/_auth/signup" });
  const router = useRouter();
  const mutation = useRegister();
  const form = useForm<
    z.input<typeof signupSchema>,
    unknown,
    z.output<typeof signupSchema>
  >({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", password: "" },
  });
  const onSubmit = (values: z.output<typeof signupSchema>) => {
    if (mutation.isPending) return;
    mutation.mutate(values, {
      onSuccess: (session) => {
        if (redirect) router.history.push(redirect);
        else void router.navigate({ to: getHomeForRole(session.user.role) });
      },
      onError: (error) => {
        if (
          error instanceof ApiError &&
          error.code === "VALIDATION_ERROR" &&
          error.fieldErrors
        ) {
          for (const field of ["name", "email", "password"] as const) {
            if (error.fieldErrors[field]) {
              form.setError(field, { message: "Valor inválido" });
            }
          }
        }
      },
    });
  };
  const preserveRedirect = redirect ? { redirect } : {};

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-950">Criar sua conta</h1>
      <p className="mt-2 text-sm text-slate-600">
        Cadastre-se para garantir seu próximo momento especial.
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
            {getErrorMessage(mutation.error)}
          </p>
        )}
        <TextField
          id="signup-name"
          label="Nome"
          autoComplete="name"
          registration={form.register("name")}
          error={form.formState.errors.name?.message}
        />
        <TextField
          id="signup-email"
          label="E-mail"
          type="email"
          autoComplete="email"
          registration={form.register("email")}
          error={form.formState.errors.email?.message}
        />
        <PasswordField
          id="signup-password"
          label="Senha"
          autoComplete="new-password"
          helperText="Mínimo de 8 caracteres"
          registration={form.register("password")}
          error={form.formState.errors.password?.message}
        />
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
          {mutation.isPending ? "Criando conta..." : "Criar conta"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Já tem conta?{" "}
        <Link
          to="/login"
          search={preserveRedirect}
          className="font-semibold text-violet-700 underline-offset-4 hover:underline"
        >
          Entrar
        </Link>
      </p>
    </>
  );
}
