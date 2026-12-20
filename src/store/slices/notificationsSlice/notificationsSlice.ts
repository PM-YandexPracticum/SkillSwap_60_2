import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type NotificationType = 'request' | 'message' | 'system'

export interface Notification {
  id: string
  userId: string // кому адресовано
  type: NotificationType
  message: string
  isRead: boolean
  createdAt: string
}

interface NotificationsState {
  notifications: Notification[]
}

const initialState: NotificationsState = {
  notifications: [],
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification(state, { payload }: PayloadAction<Notification>) {
      // Дубль по id
      if (!state.notifications.some((n) => n.id === payload.id)) {
        state.notifications.push(payload)
      }
    },
    setNotifications(state, { payload }: PayloadAction<Notification[]>) {
      state.notifications = payload
    },
    markAllAsRead(state, { payload }: PayloadAction<string>) {
      state.notifications.forEach((n) => {
        if (n.userId === payload) n.isRead = true
      })
    },
    clearNotifications(state, { payload }: PayloadAction<string>) {
      state.notifications = state.notifications.filter((n) => n.userId !== payload)
    },
  },
  selectors: {
    selectNotificationsByUser: (state, userId: string) =>
      state.notifications.filter((n) => n.userId === userId),
    selectUnreadCount: (state, userId: string) =>
      state.notifications.filter((n) => n.userId === userId && !n.isRead).length,
  },
})

export const { addNotification, setNotifications, markAllAsRead, clearNotifications } =
  notificationsSlice.actions
export const { selectNotificationsByUser, selectUnreadCount } =
  notificationsSlice.selectors
export default notificationsSlice.reducer