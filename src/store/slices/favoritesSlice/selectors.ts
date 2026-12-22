import type { RootState } from '@/store'
import { selectUserById } from '../usersSlice/usersSlice'
import type { FavoritesState } from './favoritesSlice'

interface FavoritesRootState {
  favorites: FavoritesState
}

export function selectFavoriteIds(state: FavoritesRootState, userId: string): string[] {
  return state.favorites.byUser[userId] ?? []
}

export function selectFavoriteUsers(
  state: Pick<RootState, 'users' | 'favorites'>,
  userId: string,
) {
  return selectFavoriteIds(state, userId)
    .map((id) => selectUserById(state, id))
    .filter((user): user is NonNullable<typeof user> => Boolean(user))
}

export function selectIsFavorite(
  state: FavoritesRootState,
  userId: string,
  targetUserId: string,
): boolean {
  return selectFavoriteIds(state, userId).includes(targetUserId)
}

export function selectLikesCount(state: FavoritesRootState, targetUserId: string): number {
  return Object.values(state.favorites.byUser).filter((ids) => ids.includes(targetUserId)).length
}
