export function ProgressBar({ value, max, label }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0

  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <p className="font-semibold text-slate-700">{label}</p>
        <p className="font-semibold text-slate-900">
          {value}/{max} hrs
        </p>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-600 to-mint-500 transition-[width] duration-700"
          style={{ width: `${pct}%` }}
          aria-hidden="true"
        />
      </div>
      <p className="mt-2 text-sm text-slate-600">{pct}% of monthly goal</p>
    </div>
  )
}

