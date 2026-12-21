import { beforeEach, describe, expect, it, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import usersReducer from '../usersSlice/usersSlice'
import { readFavorites } from './favoritesStorage'
import {
  favoritesReducer,
  loadFavorites,
  persistFavorites,
  restoreFavorites,
  toggleFavorite,
} from './favoritesSlice'
import {
  selectFavoriteIds,
  selectFavoriteUsers,
  selectIsFavorite,
  selectLikesCount,
} from './selectors'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import * as favoritesApi from '@/api/favorites'
import type { User } from '@/shared/types'

vi.mock('@/api/favorites', () => ({
  fetchFavorites: vi.fn(),
}))

function makeStore() {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
      users: usersReducer,
    },
  })
}

describe('favoritesSlice', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('добавляет пользователя в избранное', () => {
    const store = makeStore()
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))

    expect(selectFavoriteIds(store.getState(), 'u1')).toEqual(['u2'])
    expect(selectIsFavorite(store.getState(), 'u1', 'u2')).toBe(true)
  })

  it('повторное нажатие удаляет пользователя из избранного', () => {
    const store = makeStore()
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))

    expect(selectFavoriteIds(store.getState(), 'u1')).toEqual([])
    expect(selectIsFavorite(store.getState(), 'u1', 'u2')).toBe(false)
  })

  it('исключает дубликаты', () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.FAVORITES,
      JSON.stringify([{ userId: 'u1', favoriteIds: ['u2', 'u2', 'u3'] }]),
    )

    const store = makeStore()
    store.dispatch(restoreFavorites(readFavorites()))

    expect(selectFavoriteIds(store.getState(), 'u1')).toEqual(['u2', 'u3'])
  })

  it('у разных аккаунтов независимые списки избранного', () => {
    const store = makeStore()
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))
    store.dispatch(toggleFavorite({ userId: 'u3', targetUserId: 'u2' }))

    expect(selectFavoriteIds(store.getState(), 'u1')).toEqual(['u2'])
    expect(selectFavoriteIds(store.getState(), 'u3')).toEqual(['u2'])
  })

  it('сохраняет избранное в localStorage и восстанавливает', () => {
    const store = makeStore()
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))

    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.FAVORITES)).toContain('u2')

    const store2 = makeStore()
    store2.dispatch(restoreFavorites(readFavorites()))
    expect(selectFavoriteIds(store2.getState(), 'u1')).toEqual(['u2'])
  })

  it('persistFavorites сохраняет текущее состояние в localStorage', () => {
    const store = makeStore()
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))
    localStorage.clear()

    store.dispatch(persistFavorites())

    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.FAVORITES)).toContain('u2')
  })

  it('loadFavorites загружает моки и мержит с localStorage', async () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.FAVORITES,
      JSON.stringify([{ userId: 'u1', favoriteIds: ['u2'] }]),
    )
    vi.mocked(favoritesApi.fetchFavorites).mockResolvedValue([
      { userId: 'u1', favoriteIds: ['u3'] },
      { userId: 'u5', favoriteIds: ['u1'] },
    ])

    const store = makeStore()
    await store.dispatch(loadFavorites())

    expect(store.getState().favorites.status).toBe('succeeded')
    expect(selectFavoriteIds(store.getState(), 'u1')).toEqual(['u3'])
    expect(selectFavoriteIds(store.getState(), 'u5')).toEqual(['u1'])
  })

  it('selectLikesCount считает лайки от всех аккаунтов', () => {
    const store = makeStore()
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))
    store.dispatch(toggleFavorite({ userId: 'u3', targetUserId: 'u2' }))
    store.dispatch(toggleFavorite({ userId: 'u5', targetUserId: 'u2' }))

    expect(selectLikesCount(store.getState(), 'u2')).toBe(3)
  })

  it('selectFavoriteUsers возвращает данные пользователей из usersSlice', () => {
    const users: User[] = [
      {
        id: 'u2',
        name: 'Анна',
        email: 'anna@example.com',
        cityId: 'kazan',
        birthDate: '1999-08-20',
        gender: 'female',
        avatarUrl: null,
        aboutMe: '',
        learningSubcategoryIds: [],
        createdAt: '2024-03-22T12:15:00.000Z',
      },
    ]
    const store = makeStore()
    store.dispatch({ type: 'users/loadUsers/fulfilled', payload: users })
    store.dispatch(toggleFavorite({ userId: 'u1', targetUserId: 'u2' }))

    const result = selectFavoriteUsers(store.getState(), 'u1')
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Анна')
  })
})
