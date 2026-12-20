import { matchPath, useLocation, useNavigate, type Path } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'

export type AuthNavigationState = {
  from?: Pick<Path, 'pathname' | 'search' | 'hash'>
}

export function useCloseAuthPage() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const from = (state as AuthNavigationState | null)?.from

  return () => {
    const canReturn =
      from &&
      !matchPath(ROUTES.PROFILE, from.pathname) &&
      !matchPath(ROUTES.FAVORITES, from.pathname)

    navigate(canReturn ? from : ROUTES.HOME, { replace: true })
  }
}