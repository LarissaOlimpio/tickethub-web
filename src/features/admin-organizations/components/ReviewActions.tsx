import { useEffect, useState } from "react";
import { ApiError } from "@/api/http";
import type { OrganizationSummary } from "@/api/admin-organizations";
import { useApproveOrganization, useRejectOrganization } from "../hooks/useAdminOrganizations";

export function ReviewActions({ organization, onSuccess }: { organization: OrganizationSummary; onSuccess?: (message: string) => void }) {
  const [mode, setMode] = useState<"approve" | "reject" | null>(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const approve = useApproveOrganization();
  const reject = useRejectOrganization();
  const pending = approve.isPending || reject.isPending;
  useEffect(() => { if (!error) return; const timer = window.setTimeout(() => setError(""), 5000); return () => window.clearTimeout(timer); }, [error]);
  const open = (next: "approve" | "reject") => { setError(""); approve.reset(); reject.reset(); setMode(next); };
  const confirm = () => {
    setError("");
    if (mode === "approve") approve.mutate(organization.id, { onSuccess: () => { setMode(null); onSuccess?.(`Empresa aprovada. Convite enviado para ${organization.contactEmail ?? "—"}.`); }, onError: (cause) => setError(cause instanceof ApiError && cause.code === "EMAIL_ALREADY_EXISTS" ? "Já existe uma conta com este e-mail. Resolva isso antes de aprovar." : cause instanceof ApiError && cause.code === "ORGANIZATION_INVALID_STATE" ? "Esta empresa não pode ser aprovada no estado atual." : "Não foi possível aprovar a empresa.") });
    else reject.mutate({ id: organization.id, ...(reason.trim() ? { reason: reason.trim() } : {}) }, { onSuccess: () => { setMode(null); setReason(""); onSuccess?.("Empresa recusada."); }, onError: () => setError("Não foi possível recusar a empresa.") });
  };
  return <>
    {organization.status === "PENDING" && <div className="flex flex-wrap gap-2"><button type="button" onClick={() => open("approve")} className="rounded-lg bg-green-700 px-3 py-2 text-sm font-semibold text-white">Aprovar</button><button type="button" onClick={() => open("reject")} className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-700">Recusar</button></div>}
    {error && !mode && <p role="alert" className="text-sm text-red-700">{error}</p>}
    {mode && <div role="dialog" aria-modal="true" aria-labelledby="review-title" className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4"><section className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"><h2 id="review-title" className="text-xl font-bold">{mode === "approve" ? `Aprovar ${organization.name}? Um convite será enviado para ${organization.contactEmail ?? "—"}.` : `Recusar ${organization.name}?`}</h2>{mode === "reject" && <label className="mt-5 block text-sm font-semibold">Motivo<textarea maxLength={500} value={reason} onChange={(event) => setReason(event.target.value)} className="mt-1 min-h-24 w-full rounded-lg border border-slate-300 p-3" /><span className="mt-1 block text-right text-xs text-slate-500">{reason.length}/500</span></label>}{error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}<div className="mt-5 flex justify-end gap-3"><button type="button" disabled={pending} onClick={() => { setMode(null); setError(""); }} className="rounded-lg border px-4 py-2">Cancelar</button><button type="button" disabled={pending} onClick={confirm} className="rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white">{pending ? "Salvando..." : mode === "approve" ? "Aprovar empresa" : "Recusar empresa"}</button></div></section></div>}
  </>;
}
