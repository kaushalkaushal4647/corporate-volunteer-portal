export function StatGrid({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="card card-hover p-5">
          <p className="text-2xl font-extrabold tracking-tight text-slate-900">{s.value}</p>
          <p className="mt-1 text-sm font-semibold text-slate-600">{s.label}</p>
        </div>
      ))}
    </div>
  )
}

