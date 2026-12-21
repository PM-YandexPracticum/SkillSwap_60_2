import { describe, it, expect } from 'vitest'
import requestsReducer, { addRequest, setRequests, updateRequestStatus } from './requestsSlice'
import type { SwapRequest } from '@/shared/types'

const mockRequest: SwapRequest = {
  id: 'req-1',
  skillId: 'skill-1',
  fromUserId: 'user-1',
  toUserId: 'user-2',
  status: 'pending',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

describe('requestsSlice', () => {
  it('добавляет заявку', () => {
    const state = requestsReducer({ requests: [] }, addRequest(mockRequest))
    expect(state.requests).toHaveLength(1)
    expect(state.requests[0]).toEqual(mockRequest)
  })

  it('не добавляет дубль (тот же fromUserId + skillId + toUserId)', () => {
    const state1 = requestsReducer({ requests: [] }, addRequest(mockRequest))
    const state2 = requestsReducer(state1, addRequest(mockRequest))
    expect(state2.requests).toHaveLength(1)
  })

  it('восстанавливает заявки через setRequests', () => {
    const state = requestsReducer({ requests: [] }, setRequests([mockRequest]))
    expect(state.requests).toHaveLength(1)
  })

  it('обновляет статус заявки', () => {
    const state1 = requestsReducer({ requests: [] }, addRequest(mockRequest))
    const state2 = requestsReducer(
      state1,
      updateRequestStatus({ id: 'req-1', status: 'accepted' })
    )
    expect(state2.requests[0].status).toBe('accepted')
  })
})