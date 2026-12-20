import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { clearAuthUser, getAuthUser, saveAuthUser } from '@/features/auth/model/authUtils'
import type { AuthUser } from '@/shared/types'
import type { AppDispatch, RootState } from '@/store'
import { selectUserById } from '../usersSlice/usersSlice'
import { persistFavorites } from '../favoritesSlice/favoritesSlice'

interface AuthState {
  session: AuthUser | null
  isRestored: boolean
  isRegistrationSuccess: boolean
}

const initialState: AuthState = {
  session: null,
  isRestored: false,
  isRegistrationSuccess: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, { payload }: PayloadAction<AuthUser | null>) {
      state.session = payload
      state.isRestored = true
    },
    setRegistrationSuccess(state, { payload }: PayloadAction<boolean>) {
      state.isRegistrationSuccess = payload
    },
  },
  selectors: {
    selectIsAuthenticated: (state) => state.session !== null,
    selectIsSessionRestored: (state) => state.isRestored,
    selectIsRegistrationSuccess: (state) => state.isRegistrationSuccess,
  },
})

export const { setSession, setRegistrationSuccess } = authSlice.actions

export const createSession =
  ({ id, name, email }: Omit<AuthUser, 'token'>) =>
  (dispatch: AppDispatch) => {
    dispatch(setSession(saveAuthUser({ id, name, email })))
  }

export const restoreSession = () => (dispatch: AppDispatch) => {
  dispatch(setSession(getAuthUser()))
}

export const logout = () => (dispatch: AppDispatch) => {
  dispatch(persistFavorites())
  try {
    clearAuthUser()
  } finally {
    dispatch(setSession(null))
  }
}

export const clearRegistrationSuccess = () => (dispatch: AppDispatch) => {
  dispatch(setRegistrationSuccess(false))
}

export const { selectIsAuthenticated, selectIsSessionRestored, selectIsRegistrationSuccess } =
  authSlice.selectors

export function selectCurrentUser(state: Pick<RootState, 'auth' | 'users'>) {
  const { session } = state.auth
  return session ? selectUserById(state, session.id) : undefined
}

export default authSlice.reducer
