import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchUsers, type User } from '@/entities/user'

interface UsersState {
  items: User[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: UsersState = {
  items: [],
  status: 'idle',
  error: null,
}

export const loadUsers = createAsyncThunk<User[], void, { state: { users: UsersState } }>(
  'users/loadUsers',
  () => fetchUsers(),
  {
    condition: (_, { getState }) => getState().users.status !== 'loading',
  },
)

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser(state, action: PayloadAction<User>) {
      state.items.push(action.payload)
    },
    updateUser(state, action: PayloadAction<User>) {
      const index = state.items.findIndex((user) => user.id === action.payload.id)
      if (index >= 0) {
        state.items[index] = action.payload
      } else {
        state.items.push(action.payload)
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Не удалось загрузить пользователей'
      })
  },
  selectors: {
    selectUsers: (state) => state.items,
    selectUserById: (state, id: User['id']) => state.items.find((user) => user.id === id),
    selectUsersStatus: (state) => state.status,
    selectUsersError: (state) => state.error,
  },
})

export const { addUser, updateUser } = usersSlice.actions

export const { selectUsers, selectUserById, selectUsersStatus, selectUsersError } =
  usersSlice.selectors

export default usersSlice.reducer
