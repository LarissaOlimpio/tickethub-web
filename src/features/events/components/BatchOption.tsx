import type { TicketBatch } from "@/api/types";

export function BatchOption({
  batch,
  selected,
  onSelect,
}: {
  batch: TicketBatch;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      disabled={batch.soldOut}
      aria-pressed={selected}
      onClick={onSelect}
      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${selected ? "border-violet-700 bg-violet-50 ring-1 ring-violet-700" : "border-slate-200 hover:border-violet-300"}`}
    >
      <span>
        <span className="block font-semibold">{batch.name}</span>
        {batch.soldOut ? (
          <span className="text-xs">Lote esgotado</span>
        ) : (
          <span className="text-xs text-slate-500">
            {batch.remaining} disponíveis
          </span>
        )}
      </span>
      <span className="flex items-center gap-2 font-bold">
        {new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        }).format(batch.priceCents / 100)}
        {batch.soldOut && (
          <span className="rounded-full bg-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600">
            Esgotado
          </span>
        )}
      </span>
    </button>
  );
}
