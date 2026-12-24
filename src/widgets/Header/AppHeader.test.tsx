import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'
import { AppHeader } from './AppHeader'
import authReducer from '@/store/slices/authSlice/authSlice'
import usersReducer from '@/store/slices/usersSlice/usersSlice'
import notificationsReducer from '@/store/slices/notificationsSlice/notificationsSlice'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import type { User } from '@/shared/types'

function makeStore(preloadedState?: unknown) {
  return configureStore({
    reducer: {
      auth: authReducer,
      users: usersReducer,
      notifications: notificationsReducer,
    },
    preloadedState,
  })
}

function renderHeader(store: ReturnType<typeof makeStore>) {
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <AppHeader />
      </MemoryRouter>
    </Provider>,
  )
}

describe('AppHeader', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('показывает гостевые кнопки при отсутствии сессии', () => {
    const store = makeStore()

    renderHeader(store)

    expect(store.getState().auth.session).toBeNull()
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Зарегистрироваться' })).toBeInTheDocument()
  })

  it('показывает пользователя из сессии и вызывает logout при выходе', () => {
    const user: User = {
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
    }

    const store = makeStore({
      auth: {
        session: { id: 'u1', name: 'Иван', email: 'ivan@example.com', token: 't' },
        isRestored: true,
        isRegistrationSuccess: false,
      },
      users: { items: [user], status: 'succeeded', error: null },
    })

    const removeItemSpy = vi.spyOn(Storage.prototype, 'removeItem')

    renderHeader(store)

    fireEvent.click(screen.getByRole('button', { name: 'Иван' }))
    fireEvent.click(screen.getByRole('button', { name: /выйти/i }))

    expect(removeItemSpy).toHaveBeenCalledWith(LOCAL_STORAGE_KEYS.AUTH_USER)
    expect(store.getState().auth.session).toBeNull()
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Зарегистрироваться' })).toBeInTheDocument()

    removeItemSpy.mockRestore()
  })
})
