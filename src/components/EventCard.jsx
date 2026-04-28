import { CalendarDays, MapPin, Tag } from 'lucide-react'

export function EventCard({ event, onJoin }) {
  return (
    <div className="card card-hover overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-extrabold tracking-tight text-slate-900">
              {event.title}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="badge">
                <CalendarDays className="h-3.5 w-3.5" />
                {event.date}
              </span>
              <span className="badge">
                <MapPin className="h-3.5 w-3.5" />
                {event.location}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-3 line-clamp-3 text-sm text-slate-600">{event.description}</p>

        {event.tags?.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {event.tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                <Tag className="h-3.5 w-3.5" />
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 p-4">
        <button type="button" className="btn-primary w-full" onClick={() => onJoin(event)}>
          Join Event
        </button>
      </div>
    </div>
  )
}

