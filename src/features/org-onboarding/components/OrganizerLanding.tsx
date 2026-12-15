import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "@/components/ui/TextField";
import { getErrorMessage } from "@/lib/errors";
import { useSession } from "@/features/auth/hooks/useSession";
import { useRequestOrganization } from "../hooks/useRequestOrganization";
import { organizationRequestSchema } from "../schemas";

export function OrganizerLanding() {
  const session = useSession();
  const mutation = useRequestOrganization();
  const form = useForm<z.input<typeof organizationRequestSchema>, unknown, z.output<typeof organizationRequestSchema>>({ resolver: zodResolver(organizationRequestSchema), mode: "onTouched", defaultValues: { companyName: "", contactName: "", contactEmail: "" } });
  const submit = (values: z.output<typeof organizationRequestSchema>) => mutation.mutate(values, { onError: (error) => {
    if (error instanceof Error && "code" in error && error.code === "VALIDATION_ERROR" && "fieldErrors" in error) {
      for (const field of ["companyName", "contactName", "contactEmail"] as const) form.setError(field, { message: "Valor inválido" });
    }
  } });
  return <main className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:items-center md:py-20">
    <section><p className="text-sm font-bold uppercase tracking-wide text-violet-700">TicketHub para organizadores</p><h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Venda ingressos dos seus eventos com o TicketHub</h1><p className="mt-4 text-base leading-7 text-slate-600">Organize seus eventos e facilite a venda de ingressos em uma plataforma simples.</p>
      <ul className="mt-7 grid gap-3 text-sm font-semibold text-slate-700"><li className="rounded-xl border border-slate-200 bg-white p-4">Gerencie seus eventos em um só lugar</li><li className="rounded-xl border border-slate-200 bg-white p-4">Crie cupons de desconto</li><li className="rounded-xl border border-slate-200 bg-white p-4">Receba o convite por e-mail após a aprovação</li></ul>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {session?.role === "ORGANIZER" ? <><h2 className="text-2xl font-bold text-slate-950">Acesse seu painel</h2><Link to="/org/events" className="mt-6 block rounded-xl bg-violet-700 px-4 py-3 text-center font-bold text-white">Ir para o meu painel</Link></> : mutation.isSuccess ? <div aria-live="polite"><h2 className="text-2xl font-bold text-slate-950">Recebemos sua solicitação.</h2><p className="mt-3 text-sm leading-6 text-slate-600">Nossa equipe vai analisar o cadastro. Se for aprovado, você receberá um e-mail com o convite para criar sua senha.</p><Link to="/" className="mt-6 block rounded-xl bg-violet-700 px-4 py-3 text-center font-bold text-white">Voltar ao início</Link></div> : <><h2 className="text-2xl font-bold text-slate-950">Solicite seu cadastro</h2><p className="mt-2 text-sm text-slate-600">Usaremos estes dados apenas para analisar sua solicitação.</p><form className="mt-6 space-y-5" noValidate onSubmit={form.handleSubmit(submit)}>
        {mutation.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800">{getErrorMessage(mutation.error)}</p>}
        <TextField id="organization-company" label="Nome da empresa" autoComplete="organization" registration={form.register("companyName")} error={form.formState.errors.companyName?.message}/><TextField id="organization-contact" label="Nome do responsável" autoComplete="name" registration={form.register("contactName")} error={form.formState.errors.contactName?.message}/><TextField id="organization-email" label="E-mail do responsável" type="email" autoComplete="email" registration={form.register("contactEmail")} error={form.formState.errors.contactEmail?.message}/><button type="submit" disabled={mutation.isPending} className="w-full rounded-xl bg-violet-700 px-4 py-3 font-bold text-white disabled:opacity-70">{mutation.isPending ? "Enviando..." : "Solicitar cadastro"}</button>
      </form><p className="mt-5 text-center text-sm text-slate-600">Já sou organizador? <Link to="/login" className="font-semibold text-violet-700 underline-offset-4 hover:underline">Entrar</Link></p></>}
    </section>
  </main>;
}
