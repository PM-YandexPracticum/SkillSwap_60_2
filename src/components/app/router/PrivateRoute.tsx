import type { PropsWithChildren } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'
import { useAppSelector } from '@/store/hooks'
import { selectIsAuthenticated } from '@/store/slices/authSlice/authSlice'

export function PrivateRoute({ children = <Outlet /> }: PropsWithChildren) {
  const location = useLocation()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)

  return isAuthenticated ? (
    children
  ) : (
    <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  )
}
