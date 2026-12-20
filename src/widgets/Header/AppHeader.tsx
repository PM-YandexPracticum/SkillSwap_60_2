import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logout, selectCurrentUser } from '@/store/slices/authSlice/authSlice'
import { loadUsers, selectUsersStatus } from '@/store/slices/usersSlice/usersSlice'
import { Header } from './Header'

export function AppHeader() {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => selectCurrentUser(state) ?? state.auth.session)
  const status = useAppSelector(selectUsersStatus)

  useEffect(() => {
    if (user && status === 'idle') dispatch(loadUsers())
  }, [dispatch, user, status])

  return <Header currentUser={user} onLogout={() => dispatch(logout())} />
}
