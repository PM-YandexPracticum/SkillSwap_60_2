import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SwapRequest } from '@/shared/types'
import { addRequest } from './requestsSlice'
import { addNotification } from '../notificationsSlice'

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
    dispatch(addRequest(request))
    dispatch(
      addNotification({
        id: crypto.randomUUID(),
        userId: payload.fromUserId, // уведомление отправителю (по ТЗ)
        type: 'request',
        message:
          `Вы предложили обмен ${
            state.users?.items.find((user) => user.id === payload.toUserId)?.name ?? ''
          }`.trim() || 'Вы предложили обмен',
        isRead: false,
        createdAt: now,
      })
    )
  }
)