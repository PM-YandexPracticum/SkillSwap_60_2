import { useAppDispatch, useAppSelector } from '@/store/hooks'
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

  return (
    <Header
      currentUser={user}
      notifications={notifications}
      unreadCount={unreadCount}
      onLogout={() => dispatch(logout())}
      onReadNotification={(id) => dispatch(markNotificationAsRead(id))}
      onReadAllNotifications={() => user && dispatch(markAllAsRead(user.id))}
      onClearNotifications={() => user && dispatch(clearReadNotifications(user.id))}
    />
  )
}
