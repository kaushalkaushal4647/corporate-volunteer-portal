import { HandHeart } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-page">
        <div className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
              <HandHeart className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">Corporate Volunteer Portal</p>
              <p className="text-sm text-slate-600">Frontend-only demo for a college project</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <NavLink to="/events" className="btn-ghost">
              Events
            </NavLink>
            <NavLink to="/dashboard" className="btn-ghost">
              Dashboard
            </NavLink>
            <NavLink to="/leaderboard" className="btn-ghost">
              Leaderboard
            </NavLink>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-200 py-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Corporate Volunteer Portal</p>
          <p className="text-slate-500">No backend • Dummy data • UI/UX focused</p>
        </div>
      </div>
    </footer>
  )
}

