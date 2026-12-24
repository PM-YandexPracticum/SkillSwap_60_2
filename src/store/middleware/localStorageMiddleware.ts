import type { Middleware } from '@reduxjs/toolkit'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import type { SwapRequest } from '@/shared/types'
import type { RootState } from '@/store'
import { setSession } from '../slices/authSlice/authSlice'
import {
  addNotification,
  clearNotifications,
  clearReadNotifications,
  markNotificationAsRead,
  markAllAsRead,
  setNotifications,
  type Notification,
} from '../slices/notificationsSlice'
import { addRequest, setRequests, updateRequestStatus } from '../slices/requestsSlice'

function readList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key)
    const value: unknown = raw === null ? [] : JSON.parse(raw)

    return Array.isArray(value) ? (value as T[]) : []
  } catch {
    return []
  }
}

function saveList(key: string, value: unknown[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Не удалось сохранить данные обмена', error)
  }
}

export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  const before = store.getState() as RootState
  const result = next(action)
  const after = store.getState() as RootState
  const userId = after.auth.session?.id

  if (setSession.match(action)) {
    if (userId !== before.auth.session?.id) {
      store.dispatch(
        setRequests(userId ? readList<SwapRequest>(`${LOCAL_STORAGE_KEYS.REQUESTS}_${userId}`) : []),
      )
      store.dispatch(
        setNotifications(
          userId ? readList<Notification>(`${LOCAL_STORAGE_KEYS.NOTIFICATIONS}_${userId}`) : [],
        ),
      )
    }

    return result
  }

  if (!userId) return result

  if (
    (addRequest.match(action) || updateRequestStatus.match(action)) &&
    before.requests !== after.requests
  ) {
    saveList(`${LOCAL_STORAGE_KEYS.REQUESTS}_${userId}`, after.requests.requests)
  }

  if (
    (
      addNotification.match(action) ||
      markNotificationAsRead.match(action) ||
      markAllAsRead.match(action) ||
      clearNotifications.match(action) ||
      clearReadNotifications.match(action)
    ) &&
    before.notifications !== after.notifications
  ) {
    saveList(`${LOCAL_STORAGE_KEYS.NOTIFICATIONS}_${userId}`, after.notifications.notifications)
  }

  return result
}