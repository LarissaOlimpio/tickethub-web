import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiError } from "@/api/http";
import { PasswordField } from "@/components/ui/PasswordField";
import { getErrorMessage } from "@/lib/errors";
import { useSession } from "../hooks/useSession";
import { useAcceptInvitation, usePreviewInvitation } from "../hooks/useInvitation";
import { acceptInviteSchema } from "../schemas";

const invalidText = "Este convite é inválido ou expirou.";

export function AcceptInviteForm() {
  const { token } = useSearch({ from: "/_auth/accept-invite" });
  const session = useSession();
  const preview = usePreviewInvitation(token);
  const accept = useAcceptInvitation();
  const navigate = useNavigate();
  const form = useForm<z.input<typeof acceptInviteSchema>, unknown, z.output<typeof acceptInviteSchema>>({ resolver: zodResolver(acceptInviteSchema), mode: "onTouched", defaultValues: { password: "" } });
  const invalid = !token || (preview.error instanceof ApiError && preview.error.code === "INVALID_TOKEN") || (accept.error instanceof ApiError && accept.error.code === "INVALID_TOKEN");
  if (invalid) return <div><p role="alert" className="text-sm text-red-700">{invalidText}</p><p className="mt-2 text-sm text-slate-600">Peça um novo convite ao administrador.</p></div>;
  if (preview.isLoading) return <div aria-label="Carregando convite" className="animate-pulse space-y-4"><div className="h-7 w-2/3 rounded bg-slate-200"/><div className="h-16 rounded bg-slate-100"/><div className="h-12 rounded bg-slate-100"/></div>;
  if (preview.error || !preview.data) return <p role="alert" className="text-sm text-red-700">{getErrorMessage(preview.error)}</p>;
  const emailAlreadyExists = accept.error instanceof ApiError && accept.error.code === "EMAIL_ALREADY_EXISTS";
  return <>
    {session && <p className="mb-5 rounded-lg bg-violet-50 px-3 py-2.5 text-sm text-violet-900">Você está conectado como {session.name}. Ao continuar, esta sessão será substituída.</p>}
    <h1 className="text-2xl font-bold text-slate-950">Olá, {preview.data.inviteeName}!</h1><p className="mt-2 text-sm leading-6 text-slate-600">Você foi convidado(a) para administrar {preview.data.organizationName} no TicketHub.</p><p className="mt-5 text-sm font-semibold text-slate-800">{preview.data.email}</p>
    <form className="mt-6 space-y-5" noValidate onSubmit={form.handleSubmit(({ password }) => accept.mutate({ token: token!, password }, { onSuccess: () => void navigate({ to: "/org/events" }) }))}>
      {emailAlreadyExists ? <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-800">Este e-mail já possui uma conta. Entre com a sua senha. <Link to="/login" className="font-semibold underline">Entrar</Link></p> : accept.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-800">{getErrorMessage(accept.error)}</p>}
      <PasswordField id="invite-password" label="Crie sua senha" autoComplete="new-password" helperText="Mínimo de 8 caracteres" registration={form.register("password")} error={form.formState.errors.password?.message}/><button type="submit" disabled={accept.isPending} className="w-full rounded-xl bg-violet-700 px-4 py-3 font-bold text-white disabled:opacity-70">{accept.isPending ? "Entrando..." : "Criar senha e entrar"}</button>
    </form>
  </>;
}
