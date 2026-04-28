import { ArrowRight, Globe2, Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { NavLink } from 'react-router-dom'
import { EventCard } from '../components/EventCard.jsx'
import { StatGrid } from '../components/StatGrid.jsx'
import { useToast } from '../hooks/useToast.js'
import { getEvents } from '../data/eventsStore.js'
import { impactStats } from '../data/mockData.js'

export function HomePage() {
  const { showToast } = useToast()
  const events = useMemo(() => getEvents(), [])

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 right-[-90px] h-72 w-72 rounded-full bg-brand-200 blur-3xl" />
          <div className="absolute -bottom-28 left-[-90px] h-72 w-72 rounded-full bg-mint-200 blur-3xl" />
        </div>

        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              <Sparkles className="h-4 w-4 text-brand-600" />
              Goodera-inspired, college-project friendly
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Corporate Volunteer Portal
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              A clean, modern portal to explore impact events, track volunteer hours, and celebrate
              top contributors — all with dummy data and no backend.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <NavLink to="/events" className="btn-primary">
                Explore Events
                <ArrowRight className="h-4 w-4" />
              </NavLink>
              <NavLink to="/dashboard" className="btn-secondary">
                View Dashboard
              </NavLink>
            </div>
          </div>

          <div className="card p-6 lg:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50">
                <Globe2 className="h-6 w-6 text-brand-700" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-600">Today’s highlight</p>
                <p className="text-lg font-extrabold tracking-tight text-slate-900">
                  Volunteer with purpose
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-sm font-semibold text-slate-700">Suggested next step</p>
                <NavLink to="/events" className="text-sm font-extrabold text-brand-700">
                  Browse →
                </NavLink>
              </div>
              <button
                type="button"
                className="btn-primary w-full"
                onClick={() =>
                  showToast({
                    type: 'success',
                    title: 'Nice!',
                    message: 'This is a frontend-only demo (dummy data).',
                  })
                }
              >
                Show Demo Toast
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900">Impact stats</h3>
            <p className="mt-1 text-sm text-slate-600">Snapshot of the program’s reach (dummy).</p>
          </div>
        </div>
        <StatGrid stats={impactStats} />
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900">
              Featured events
            </h3>
            <p className="mt-1 text-sm text-slate-600">Start with something simple and high impact.</p>
          </div>
          <NavLink to="/events" className="btn-ghost">
            See all
            <ArrowRight className="h-4 w-4" />
          </NavLink>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <EventCard
              key={e.id}
              event={e}
              onJoin={() =>
                showToast({
                  type: 'success',
                  title: 'Successfully Registered',
                  message: `You joined “${e.title}”.`,
                })
              }
            />
          ))}
        </div>
      </section>
    </div>
  )
}

