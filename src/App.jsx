import { Navigate, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './components/ToastProvider.jsx'
import { RequireAdmin } from './components/RequireAdmin.jsx'
import { AppLayout } from './layouts/AppLayout.jsx'
import { AdminEventsPage } from './pages/AdminEventsPage.jsx'
import { DashboardPage } from './pages/DashboardPage.jsx'
import { EventsPage } from './pages/EventsPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { LeaderboardPage } from './pages/LeaderboardPage.jsx'
import { LoginPage } from './pages/LoginPage.jsx'

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route
            path="/admin/events"
            element={
              <RequireAdmin>
                <AdminEventsPage />
              </RequireAdmin>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ToastProvider>
  )
}
