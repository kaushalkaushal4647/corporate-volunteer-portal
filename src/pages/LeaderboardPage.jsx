import { Crown, Medal, Trophy } from 'lucide-react'
import { PageHeader } from '../components/PageHeader.jsx'
import { leaderboard } from '../data/mockData.js'

function rankIcon(rank) {
  if (rank === 1) return <Crown className="h-4 w-4 text-amber-600" />
  if (rank === 2) return <Medal className="h-4 w-4 text-slate-500" />
  if (rank === 3) return <Trophy className="h-4 w-4 text-amber-700" />
  return null
}

export function LeaderboardPage() {
  return (
    <div>
      <PageHeader
        title="Leaderboard"
        subtitle="Top volunteers by points (dummy data)."
      />

      <div className="card overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <p className="text-lg font-extrabold tracking-tight text-slate-900">
            Top volunteers
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Points are a simple multiplier of volunteer activity (for demo).
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {leaderboard.map((u, idx) => {
            const rank = idx + 1
            return (
              <div
                key={u.id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-sm font-extrabold text-slate-700">
                    {rank}
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 truncate text-sm font-extrabold text-slate-900">
                      {u.name}
                      {rankIcon(rank)}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{u.hours} hrs contributed</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold text-brand-700">
                    {u.points} pts
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

