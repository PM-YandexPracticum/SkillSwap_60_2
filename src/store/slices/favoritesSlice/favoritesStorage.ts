import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

export interface FavoriteRecord {
  userId: string
  favoriteIds: string[]
}

export function readFavorites(): FavoriteRecord[] {
  const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.FAVORITES)
  if (raw === null) return []

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as FavoriteRecord[]
  } catch {
    return []
  }
}

export function saveFavorites(records: FavoriteRecord[]): void {
  localStorage.setItem(LOCAL_STORAGE_KEYS.FAVORITES, JSON.stringify(records))
}

export function mergeFavoritesByUser(
  mocks: FavoriteRecord[],
  local: FavoriteRecord[],
): FavoriteRecord[] {
  const map = new Map<string, FavoriteRecord>()

  for (const record of mocks) {
    map.set(record.userId, { userId: record.userId, favoriteIds: [...record.favoriteIds] })
  }

  for (const record of local) {
    map.set(record.userId, { userId: record.userId, favoriteIds: [...record.favoriteIds] })
  }

  return Array.from(map.values())
}
