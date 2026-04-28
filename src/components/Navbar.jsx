import { HandHeart, LayoutDashboard, ListChecks, LogIn, Shield, Trophy } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { isAdmin } from '../auth/role.js'

const linkBase =
  'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition'

function NavItem({ to, icon: Icon, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          linkBase,
          isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100',
        ].join(' ')
      }
    >
      <Icon className="h-4 w-4" />
      {children}
    </NavLink>
  )
}

export function Navbar() {
  const admin = isAdmin()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 font-extrabold tracking-tight">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-mint-500 text-white shadow-soft">
              <HandHeart className="h-5 w-5" />
            </span>
            <span className="hidden text-slate-900 sm:block">Volunteer Portal</span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            <NavItem to="/events" icon={ListChecks}>
              Events
            </NavItem>
            <NavItem to="/leaderboard" icon={Trophy}>
              Leaderboard
            </NavItem>
            <NavItem to="/dashboard" icon={LayoutDashboard}>
              Dashboard
            </NavItem>
            {admin ? (
              <NavItem to="/admin/events" icon={Shield}>
                Admin
              </NavItem>
            ) : null}
          </nav>

          <div className="flex items-center gap-2">
            <NavLink to="/login" className="btn-secondary">
              <LogIn className="h-4 w-4" />
              Login
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  )
}

