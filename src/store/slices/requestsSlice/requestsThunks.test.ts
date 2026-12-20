import { describe, it, expect } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import { sendSwapRequest } from './requestsThunks'
import requestsReducer from './requestsSlice'
import { notificationsReducer } from '../notificationsSlice'

const createTestStore = () =>
  configureStore({
    reducer: {
      requests: requestsReducer,
      notifications: notificationsReducer,
    },
  })

describe('sendSwapRequest', () => {
  it('создаёт заявку и уведомление', async () => {
    const store = createTestStore()
    await store.dispatch(
      sendSwapRequest({ fromUserId: 'user-1', toUserId: 'user-2', skillId: 'skill-1' })
    )
    const state = store.getState()
    expect(state.requests.requests).toHaveLength(1)
    expect(state.notifications.notifications).toHaveLength(1)
  })

  it('не создаёт дубль при повторной отправке', async () => {
    const store = createTestStore()
    await store.dispatch(
      sendSwapRequest({ fromUserId: 'user-1', toUserId: 'user-2', skillId: 'skill-1' })
    )
    await store.dispatch(
      sendSwapRequest({ fromUserId: 'user-1', toUserId: 'user-2', skillId: 'skill-1' })
    )
    const state = store.getState()
    expect(state.requests.requests).toHaveLength(1)
    expect(state.notifications.notifications).toHaveLength(1)
  })
})