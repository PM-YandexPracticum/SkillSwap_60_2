import { createSlice, type Dispatch, type PayloadAction } from '@reduxjs/toolkit'
import { clearAuthUser, getAuthUser, saveAuthUser } from '@/features/auth/model/authUtils'
import type { AuthUser } from '@/shared/types'
import type { RootState } from '@/store'
import { selectUserById } from '../usersSlice/usersSlice'

interface AuthState {
  session: AuthUser | null
  isRestored: boolean
}

const initialState: AuthState = {
  session: null,
  isRestored: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, { payload }: PayloadAction<AuthUser | null>) {
      state.session = payload
      state.isRestored = true
    },
  },
  selectors: {
    selectIsAuthenticated: (state) => state.session !== null,
    selectIsSessionRestored: (state) => state.isRestored,
  },
})

const { setSession } = authSlice.actions

export const createSession =
  ({ id, name, email }: Omit<AuthUser, 'token'>) =>
  (dispatch: Dispatch) => {
    dispatch(setSession(saveAuthUser({ id, name, email })))
  }

export const restoreSession = () => (dispatch: Dispatch) => {
  dispatch(setSession(getAuthUser()))
}

export const logout = () => (dispatch: Dispatch) => {
  try {
    clearAuthUser()
  } finally {
    dispatch(setSession(null))
  }
}

export const { selectIsAuthenticated, selectIsSessionRestored } = authSlice.selectors

export function selectCurrentUser(state: Pick<RootState, 'auth' | 'users'>) {
  const { session } = state.auth
  return session ? selectUserById(state, session.id) : undefined
}

export default authSlice.reducer
