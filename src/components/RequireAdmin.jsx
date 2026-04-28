import { Navigate, useLocation } from 'react-router-dom'
import { isAdmin } from '../auth/role.js'

export function RequireAdmin({ children }) {
  const location = useLocation()

  if (!isAdmin()) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}

