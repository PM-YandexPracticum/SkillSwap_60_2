import { useEffect, useRef, type ReactNode } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '@/store'
import {
  logout,
  restoreSession,
  selectCurrentUser,
  selectIsAuthenticated,
  selectIsSessionRestored,
} from '@/store/slices/authSlice/authSlice'
import { loadUsers, selectUsersStatus } from '@/store/slices/usersSlice/usersSlice'
import { loadSkills } from '@/store/slices/skillsSlice'
import { loadFavorites } from '@/store/slices/favoritesSlice/favoritesSlice'

interface AppInitializerProps {
  children: ReactNode
}

export function AppInitializer({ children }: AppInitializerProps) {
  const dispatch = useDispatch<AppDispatch>()
  const initializedRef = useRef(false)

  const usersStatus = useSelector((state: RootState) => selectUsersStatus(state))
  const isRestored = useSelector((state: RootState) => selectIsSessionRestored(state))
  const isAuthenticated = useSelector((state: RootState) => selectIsAuthenticated(state))
  const currentUser = useSelector((state: RootState) => selectCurrentUser(state))

  // 1. Однократная инициализация: сессия + справочники
  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true

    if (!isRestored) {
      dispatch(restoreSession())
    }
    dispatch(loadUsers())
    dispatch(loadSkills())
    dispatch(loadFavorites())
  }, [dispatch, isRestored])

  // 2. После успешной загрузки пользователей проверяем сессию
  useEffect(() => {
    if (usersStatus === 'succeeded' && isAuthenticated && !currentUser) {
      dispatch(logout())
    }
  }, [dispatch, usersStatus, isAuthenticated, currentUser])

  return <>{children}</>
}
