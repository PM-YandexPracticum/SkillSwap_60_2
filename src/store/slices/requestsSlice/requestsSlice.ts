import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RequestStatus, SwapRequest } from '@/shared/types'

interface RequestsState {
  requests: SwapRequest[]
}

const initialState: RequestsState = {
  requests: [],
}

const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    addRequest(state, { payload }: PayloadAction<SwapRequest>) {
      // Проверка на дубль: тот же fromUserId + skillId + toUserId
      const exists = state.requests.some(
        (r) =>
          r.fromUserId === payload.fromUserId &&
          r.skillId === payload.skillId &&
          r.toUserId === payload.toUserId
      )
      if (!exists) {
        state.requests.push(payload)
      }
    },
    setRequests(state, { payload }: PayloadAction<SwapRequest[]>) {
      state.requests = payload
    },
    updateRequestStatus(
      state,
      { payload }: PayloadAction<{ id: string; status: RequestStatus }>
    ) {
      const request = state.requests.find((r) => r.id === payload.id)
      if (request) {
        request.status = payload.status
        request.updatedAt = new Date().toISOString()
      }
    },
  },
  selectors: {
    selectRequestStatusBySkill: (state, skillId: string) => {
      const request = state.requests.find((r) => r.skillId === skillId)
      return request?.status ?? null
    },
    selectRequestsByUser: (state, userId: string) =>
      state.requests.filter((r) => r.fromUserId === userId || r.toUserId === userId),
  },
})

export const { addRequest, setRequests, updateRequestStatus } = requestsSlice.actions
export const { selectRequestStatusBySkill, selectRequestsByUser } =
  requestsSlice.selectors
export default requestsSlice.reducer