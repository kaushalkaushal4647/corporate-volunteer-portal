import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useToast } from '../hooks/useToast.js'
import { setRole } from '../auth/role.js'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { showToast } = useToast()

  const [email, setEmail] = useState('student@college.edu')
  const [password, setPassword] = useState('password')
  const [show, setShow] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    const role = email.toLowerCase().includes('admin') ? 'admin' : 'volunteer'
    setRole(role)

    showToast({
      type: 'success',
      title: 'Logged in',
      message: `Demo login (no authentication). Role: ${role}.`,
    })

    const to = location.state?.from || '/dashboard'
    navigate(to)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 right-[-90px] h-72 w-72 rounded-full bg-brand-200 blur-3xl" />
        <div className="absolute -bottom-28 left-[-90px] h-72 w-72 rounded-full bg-mint-200 blur-3xl" />
      </div>

      <div className="relative grid lg:grid-cols-2">
        <div className="p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
            <Lock className="h-4 w-4 text-brand-600" />
            Demo login (frontend-only)
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Use any email/password — this project has no backend.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Email</span>
              <div className="relative mt-2">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="input pl-9"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Password</span>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="input pl-9 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={show ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-50 hover:text-slate-600"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? 'Hide password' : 'Show password'}
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>

            <button type="submit" className="btn-primary w-full">
              Login to Dashboard
            </button>

            <p className="text-center text-sm text-slate-600">
              Tip: after login, open the Leaderboard to see top volunteers.
            </p>
          </form>
        </div>

        <div className="hidden border-l border-slate-200 bg-gradient-to-br from-brand-600 to-mint-500 p-10 text-white lg:block">
          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
            <p className="text-sm font-semibold text-white/90">Why this portal?</p>
            <p className="mt-2 text-2xl font-extrabold tracking-tight">Clean. Simple. Professional.</p>
            <ul className="mt-4 space-y-2 text-sm text-white/90">
              <li>Card-based layout and soft gradients</li>
              <li>Smooth hover + fade-in animations</li>
              <li>Responsive pages with dummy data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

