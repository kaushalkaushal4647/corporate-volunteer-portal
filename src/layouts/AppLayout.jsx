import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '../components/Footer.jsx'
import { Navbar } from '../components/Navbar.jsx'

export function AppLayout() {
  const location = useLocation()
  const hideFooter = location.pathname === '/login'

  return (
    <div className="min-h-dvh">
      <Navbar />
      <main className="container-page py-8">
        <Outlet />
      </main>
      {hideFooter ? null : <Footer />}
    </div>
  )
}

