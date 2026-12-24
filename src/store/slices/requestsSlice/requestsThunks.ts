import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SwapRequest } from '@/shared/types'
import { addRequest } from './requestsSlice'
import { addNotification, type Notification } from '../notificationsSlice'

export const sendSwapRequest = createAsyncThunk(
  'requests/sendSwapRequest',
  async (payload: { fromUserId: string; toUserId: string; skillId: string }, { dispatch, getState }) => {
    const state = getState() as {
      requests: { requests: SwapRequest[] }
      users?: { items: Array<{ id: string; name: string }> }
    }
    const exists = state.requests.requests.some(
      (r) =>
        r.fromUserId === payload.fromUserId &&
        r.skillId === payload.skillId &&
        r.toUserId === payload.toUserId
    )
    if (exists) return // дубль — не создаём

    const now = new Date().toISOString()
    const request: SwapRequest = {
      id: crypto.randomUUID(),
      ...payload,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    }
        const recipient = state.users?.items.find((user) => user.id === payload.toUserId)
    const notification: Notification = {
      id: crypto.randomUUID(),
      userId: payload.fromUserId,
      skillId: payload.skillId,
      type: 'request',
      message: recipient ? `Вы предложили обмен ${recipient.name}` : 'Вы предложили обмен',
      isRead: false,
      createdAt: now,
    }

    dispatch(addRequest(request))
    dispatch(addNotification(notification))
    return request
  }
)