import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function RequireAuth() {
  const { currentUser } = useAuth()
  const location = useLocation()

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (!currentUser.hasOnboarded && location.pathname !== '/welcome') {
    return <Navigate to="/welcome" replace />
  }

  return <Outlet />
}
