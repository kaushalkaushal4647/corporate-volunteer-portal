import { Filter, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { EventCard } from '../components/EventCard.jsx'
import { PageHeader } from '../components/PageHeader.jsx'
import { useToast } from '../hooks/useToast.js'
import { getEvents } from '../data/eventsStore.js'

export function EventsPage() {
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const events = useMemo(() => getEvents(), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return events
    return events.filter((e) => {
      const hay = `${e.title} ${e.location} ${e.description} ${(e.tags || []).join(' ')}`.toLowerCase()
      return hay.includes(q)
    })
  }, [events, query])

  return (
    <div>
      <PageHeader
        title="Events"
        subtitle="Explore volunteer opportunities. Click Join to simulate registration."
        right={
          <div className="flex w-full items-center gap-2 sm:w-[360px]">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="input pl-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events..."
                aria-label="Search events"
              />
            </div>
            <button type="button" className="btn-secondary" title="Filters (demo only)">
              <Filter className="h-4 w-4" />
            </button>
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => (
          <EventCard
            key={e.id}
            event={e}
            onJoin={(event) =>
              showToast({
                type: 'success',
                title: 'Successfully Registered',
                message: `You joined “${event.title}”.`,
              })
            }
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 card p-8 text-center">
          <p className="text-sm font-semibold text-slate-900">No matches found</p>
          <p className="mt-1 text-sm text-slate-600">Try a different keyword.</p>
        </div>
      ) : null}
    </div>
  )
}

