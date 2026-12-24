import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { logout, selectCurrentUser } from '@/store/slices/authSlice/authSlice'
import { Header } from './Header'
import {
  clearReadNotifications,
  markAllAsRead,
  markNotificationAsRead,
  selectNotificationsByUser,
  selectUnreadCount,
} from '@/store/slices/notificationsSlice'

const EMPTY_NOTIFICATIONS: never[] = []

export function AppHeader() {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => selectCurrentUser(state) ?? state.auth.session)
  const notifications = useAppSelector((state) =>
    user ? selectNotificationsByUser(state, user.id) : EMPTY_NOTIFICATIONS,
  )
  const unreadCount = useAppSelector((state) =>
    user ? selectUnreadCount(state, user.id) : 0,
  )
  const [, setSearchParams] = useSearchParams()

  const handleSearch = useCallback(
    (value: string) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set('q', value)
        else next.delete('q')
        return next
      })
    },
    [setSearchParams],
  )

  return (
    <Header
      currentUser={user}
      notifications={notifications}
      unreadCount={unreadCount}
      onLogout={() => dispatch(logout())}
      onReadNotification={(id) => dispatch(markNotificationAsRead(id))}
      onReadAllNotifications={() => user && dispatch(markAllAsRead(user.id))}
      onClearNotifications={() => user && dispatch(clearReadNotifications(user.id))}
      onSearch={handleSearch}
    />
  )
}
