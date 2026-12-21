import { mergeFavoritesByUser, readFavorites, type FavoriteRecord } from '@/store/slices/favoritesSlice/favoritesStorage'

const BASE_URL = '/db'

export async function fetchFavorites(): Promise<FavoriteRecord[]> {
  const response = await fetch(`${BASE_URL}/favorites.json`)
  if (!response.ok) throw new Error('Failed to fetch favorites')
  const mocks: FavoriteRecord[] = await response.json()
  return mergeFavoritesByUser(mocks, readFavorites())
}
