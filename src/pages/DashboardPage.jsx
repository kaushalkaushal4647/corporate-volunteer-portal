import { CalendarCheck, Clock3, Star, TrendingUp } from 'lucide-react'
import { PageHeader } from '../components/PageHeader.jsx'
import { ProgressBar } from '../components/ProgressBar.jsx'
import { currentUser, joinedEvents } from '../data/mockData.js'

function SmallMetric({ icon: Icon, label, value, tone = 'brand' }) {
  const toneClasses =
    tone === 'mint'
      ? 'bg-mint-50 text-mint-700'
      : tone === 'amber'
        ? 'bg-amber-50 text-amber-700'
        : 'bg-brand-50 text-brand-700'

  return (
    <div className="card card-hover p-5">
      <div className="flex items-center gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-2xl ${toneClasses}`}>
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-600">{label}</p>
          <p className="text-xl font-extrabold tracking-tight text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  )
}

export function DashboardPage() {
  const completedCount = joinedEvents.filter((e) => e.status === 'Completed').length
  const joinedCount = joinedEvents.length
  const earnedPoints = currentUser.totalHours * 20

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome, ${currentUser.name}. Here’s your volunteer progress (dummy data).`}
      />

      <div className="grid gap-4 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-600">Monthly progress</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                  Keep building impact
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  A simple goal tracker for your college project dashboard.
                </p>
              </div>
              <div className="w-full max-w-md">
                <ProgressBar
                  value={currentUser.totalHours}
                  max={currentUser.monthlyGoalHours}
                  label="Volunteer hours"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
          <SmallMetric icon={Clock3} label="Total hours" value={`${currentUser.totalHours} hrs`} />
          <SmallMetric icon={CalendarCheck} label="Events joined" value={joinedCount} tone="mint" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <SmallMetric icon={Star} label="Points" value={earnedPoints} tone="amber" />
        <SmallMetric icon={TrendingUp} label="Completed events" value={completedCount} tone="mint" />
        <SmallMetric icon={CalendarCheck} label="Registered events" value={joinedCount - completedCount} />
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <p className="text-lg font-extrabold tracking-tight text-slate-900">Events joined</p>
            <p className="mt-1 text-sm text-slate-600">Static list (no persistence).</p>
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {joinedEvents.map((e) => (
            <div key={e.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-slate-900">{e.title}</p>
                <p className="mt-1 text-sm text-slate-600">{e.hours} hrs contribution</p>
              </div>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span
                  className={[
                    'inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold',
                    e.status === 'Completed'
                      ? 'bg-mint-50 text-mint-700'
                      : 'bg-brand-50 text-brand-700',
                  ].join(' ')}
                >
                  {e.status}
                </span>
                <span className="text-sm font-semibold text-slate-700">{e.hours} hrs</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

