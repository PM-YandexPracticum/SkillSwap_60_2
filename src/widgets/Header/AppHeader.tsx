import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logout, selectCurrentUser } from '@/store/slices/authSlice/authSlice'
import { Header } from './Header'

export function AppHeader() {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => selectCurrentUser(state) ?? state.auth.session)

  return <Header currentUser={user} onLogout={() => dispatch(logout())} />
}
