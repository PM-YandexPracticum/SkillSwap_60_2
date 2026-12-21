import { render, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { AppInitializer } from './AppInitializer'
import authReducer from '@/store/slices/authSlice/authSlice'
import usersReducer from '@/store/slices/usersSlice/usersSlice'
import { skillsReducer } from '@/store/slices/skillsSlice'
import * as usersApi from '@/entities/user'
import * as skillsApi from '@/api/skills'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'

vi.mock('@/entities/user', async (orig) => ({
  ...(await orig<typeof import('@/entities/user')>()),
  fetchUsers: vi.fn(),
}))

vi.mock('@/api/skills', async (orig) => ({
  ...(await orig<typeof import('@/api/skills')>()),
  fetchSkills: vi.fn(),
}))

function makeStore() {
  return configureStore({
    reducer: { auth: authReducer, users: usersReducer, skills: skillsReducer },
  })
}

describe('AppInitializer', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('с пустым localStorage остаётся гостем и загружает справочники', async () => {
    vi.mocked(usersApi.fetchUsers).mockResolvedValue([])
    vi.mocked(skillsApi.fetchSkills).mockResolvedValue([])

    const store = makeStore()
    render(
      <Provider store={store}>
        <AppInitializer>
          <div data-testid="app" />
        </AppInitializer>
      </Provider>,
    )

    await waitFor(() => {
      expect(store.getState().users.status).toBe('succeeded')
      expect(store.getState().skills.loading).toBe(false)
    })

    expect(store.getState().auth.session).toBeNull()
  })

  it('восстанавливает сессию и находит локального пользователя', async () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.AUTH_USER,
      JSON.stringify({ id: 'u1', name: 'Иван', email: 'ivan@example.com', token: 't' }),
    )
    vi.mocked(usersApi.fetchUsers).mockResolvedValue([
      {
        id: 'u1',
        name: 'Иван',
        email: 'ivan@example.com',
        cityId: 'moscow',
        birthDate: '1990-01-01',
        gender: 'male',
        avatarUrl: null,
        aboutMe: '',
        learningSubcategoryIds: [],
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ])
    vi.mocked(skillsApi.fetchSkills).mockResolvedValue([])

    const store = makeStore()
    render(
      <Provider store={store}>
        <AppInitializer>
          <div data-testid="app" />
        </AppInitializer>
      </Provider>,
    )

    await waitFor(() => {
      expect(store.getState().users.status).toBe('succeeded')
      expect(store.getState().auth.session?.id).toBe('u1')
    })
  })

  it('завершает сессию, если пользователь из сессии не найден', async () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.AUTH_USER,
      JSON.stringify({ id: 'u-missing', name: 'Неизвестный', email: 'x@example.com', token: 't' }),
    )
    vi.mocked(usersApi.fetchUsers).mockResolvedValue([])
    vi.mocked(skillsApi.fetchSkills).mockResolvedValue([])

    const store = makeStore()
    render(
      <Provider store={store}>
        <AppInitializer>
          <div data-testid="app" />
        </AppInitializer>
      </Provider>,
    )

    await waitFor(() => {
      expect(store.getState().users.status).toBe('succeeded')
      expect(store.getState().auth.session).toBeNull()
    })
  })

  it('повторно пытается загрузить после ошибки', async () => {
    vi.mocked(usersApi.fetchUsers)
      .mockRejectedValueOnce(new Error('fail'))
      .mockResolvedValueOnce([])
    vi.mocked(skillsApi.fetchSkills).mockResolvedValue([])

    const store = makeStore()
    render(
      <Provider store={store}>
        <AppInitializer>
          <div data-testid="app" />
        </AppInitializer>
      </Provider>,
    )

    await waitFor(() => {
      expect(store.getState().users.status).toBe('failed')
    })

    const { loadUsers } = await import('@/store/slices/usersSlice/usersSlice')
    await store.dispatch(loadUsers())
    await waitFor(() => {
      expect(store.getState().users.status).toBe('succeeded')
    })
  })
})
