import { describe, it, expect } from 'vitest'
import notificationsReducer, {
  addNotification,
  setNotifications,
  markAllAsRead,
  clearNotifications,
  type Notification,
} from './notificationsSlice'

const mockNotification: Notification = {
  id: 'notif-1',
  userId: 'user-1',
  type: 'request',
  message: 'Новая заявка',
  isRead: false,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('notificationsSlice', () => {
  it('добавляет уведомление', () => {
    const state = notificationsReducer({ notifications: [] }, addNotification(mockNotification))
    expect(state.notifications).toHaveLength(1)
  })

  it('не добавляет дубль по id', () => {
    const state1 = notificationsReducer({ notifications: [] }, addNotification(mockNotification))
    const state2 = notificationsReducer(state1, addNotification(mockNotification))
    expect(state2.notifications).toHaveLength(1)
  })

  it('помечает все уведомления пользователя как прочитанные', () => {
    const state1 = notificationsReducer({ notifications: [] }, addNotification(mockNotification))
    const state2 = notificationsReducer(state1, markAllAsRead('user-1'))
    expect(state2.notifications[0].isRead).toBe(true)
  })

  it('очищает уведомления пользователя, не трогая чужие', () => {
    const other: Notification = { ...mockNotification, id: 'notif-2', userId: 'user-2' }
    const state1 = notificationsReducer(
      { notifications: [] },
      addNotification(mockNotification)
    )
    const state2 = notificationsReducer(state1, addNotification(other))
    const state3 = notificationsReducer(state2, clearNotifications('user-1'))
    expect(state3.notifications).toHaveLength(1)
    expect(state3.notifications[0].userId).toBe('user-2')
  })

  it('восстанавливает уведомления через setNotifications', () => {
    const state = notificationsReducer(
      { notifications: [] },
      setNotifications([mockNotification])
    )
    expect(state.notifications).toHaveLength(1)
  })
})