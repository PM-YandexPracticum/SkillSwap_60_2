import type { Middleware } from '@reduxjs/toolkit'

export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action)
  const state = store.getState() as {
    auth: { session: { id: string } | null }
    requests: { requests: unknown[] }
    notifications: { notifications: unknown[] }
  }
  const userId = state.auth.session?.id
  if (userId) {
    localStorage.setItem(`skillswap_requests_${userId}`, JSON.stringify(state.requests.requests))
    localStorage.setItem(`skillswap_notifications_${userId}`, JSON.stringify(state.notifications.notifications))
  }
  return result
}