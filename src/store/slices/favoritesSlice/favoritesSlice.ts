import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ThunkAction, UnknownAction } from '@reduxjs/toolkit'
import { fetchFavorites } from '@/api/favorites'
import type { RootState } from '@/store'
import { saveFavorites, type FavoriteRecord } from './favoritesStorage'

export interface FavoritesState {
  byUser: Record<string, string[]>
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: FavoritesState = {
  byUser: {},
  status: 'idle',
  error: null,
}

function normalizeRecords(records: FavoriteRecord[]): Record<string, string[]> {
  return records.reduce<Record<string, string[]>>((acc, record) => {
    acc[record.userId] = Array.from(new Set(record.favoriteIds))
    return acc
  }, {})
}

function toStorageRecords(byUser: Record<string, string[]>): FavoriteRecord[] {
  return Object.entries(byUser).map(([userId, favoriteIds]) => ({ userId, favoriteIds }))
}

export const loadFavorites = createAsyncThunk<
  FavoriteRecord[],
  void,
  { rejectValue: string }
>('favorites/loadFavorites', async (_, { rejectWithValue }) => {
  try {
    return await fetchFavorites()
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Не удалось загрузить избранное',
    )
  }
})

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    restoreFavorites(state, action: PayloadAction<FavoriteRecord[]>) {
      state.byUser = normalizeRecords(action.payload)
    },
    toggleFavoriteAction(
      state,
      action: PayloadAction<{ userId: string; targetUserId: string }>,
    ) {
      const { userId, targetUserId } = action.payload
      const list = state.byUser[userId] ?? []

      if (list.includes(targetUserId)) {
        state.byUser[userId] = list.filter((id) => id !== targetUserId)
      } else {
        state.byUser[userId] = Array.from(new Set([...list, targetUserId]))
      }
    },
    persistFavoritesAction() {
      // сигнальный action; сохранение делает thunk ниже
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavorites.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.error = null
        state.byUser = normalizeRecords(action.payload)
      })
      .addCase(loadFavorites.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'Не удалось загрузить избранное'
      })
  },
})

export const { restoreFavorites, toggleFavoriteAction, persistFavoritesAction } =
  favoritesSlice.actions

type FavoritesThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  Pick<RootState, 'favorites'>,
  unknown,
  UnknownAction
>

export const toggleFavorite =
  (payload: { userId: string; targetUserId: string }): FavoritesThunk =>
  (dispatch, getState) => {
    dispatch(toggleFavoriteAction(payload))
    const favorites = getState().favorites
    if (!favorites) return
    saveFavorites(toStorageRecords(favorites.byUser))
  }

export const persistFavorites = (): FavoritesThunk => (_dispatch, getState) => {
  const favorites = getState().favorites
  if (!favorites) return
  saveFavorites(toStorageRecords(favorites.byUser))
}

export const favoritesReducer = favoritesSlice.reducer
export default favoritesReducer
