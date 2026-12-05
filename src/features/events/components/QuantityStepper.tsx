export function QuantityStepper({
  value,
  maximum,
  onChange,
}: {
  value: number;
  maximum: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-slate-700">Quantidade</span>
      <div className="flex items-center gap-3 rounded-lg border border-slate-300 px-2 py-1">
        <button
          type="button"
          aria-label="Diminuir quantidade"
          disabled={value <= 1}
          onClick={() => onChange(Math.max(1, value - 1))}
          className="size-8 rounded text-lg font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-violet-700 disabled:opacity-35"
        >
          −
        </button>
        <output
          aria-live="polite"
          className="min-w-5 text-center font-semibold"
        >
          {value}
        </output>
        <button
          type="button"
          aria-label="Aumentar quantidade"
          disabled={value >= maximum}
          onClick={() => onChange(Math.min(maximum, value + 1))}
          className="size-8 rounded text-lg font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-violet-700 disabled:opacity-35"
        >
          +
        </button>
      </div>
    </div>
  );
}
