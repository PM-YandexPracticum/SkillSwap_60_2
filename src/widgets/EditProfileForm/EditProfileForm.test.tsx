import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import ProfilePage from '@/pages/ProfilePage'
import authReducer from '@/store/slices/authSlice/authSlice'
import usersReducer from '@/store/slices/usersSlice/usersSlice'
import * as authApi from '@/api/auth'
import type { User } from '@/shared/types'

vi.mock('@/api/auth', async (orig) => ({
  ...(await orig<typeof import('@/api/auth')>()),
  updateUserApi: vi.fn(),
}))

const user: User = {
  id: 'u1', name: 'Иван', email: 'ivan@example.com', cityId: 'moscow',
  birthDate: '1990-01-01', gender: 'male', avatarUrl: null, aboutMe: '',
  learningSubcategoryIds: [], createdAt: '2026-01-01T00:00:00.000Z',
}

function makeStore() {
  return configureStore({
    reducer: { auth: authReducer, users: usersReducer },
    preloadedState: {
      auth: {
        session: { id: 'u1', name: 'Иван', email: 'ivan@example.com', token: 't' },
        isRestored: true,
        isRegistrationSuccess: false,
      },
      users: { items: [user], status: 'succeeded' as const, error: null },
    },
  })
}

function renderPage() {
  const store = makeStore()
  render(
    <Provider store={store}>
      <MemoryRouter>
        <ProfilePage />
      </MemoryRouter>
    </Provider>,
  )
  return store
}

describe('ProfilePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('сохраняет профиль и обновляет пользователя в сторе', async () => {
    vi.mocked(authApi.updateUserApi).mockResolvedValue({ ...user, name: 'Новое имя' })
    const store = renderPage()

    const nameInput = screen.getByLabelText(/^имя$/i)
    fireEvent.change(nameInput, { target: { value: 'Новое имя' } })
    fireEvent.click(screen.getByRole('button', { name: /сохранить/i }))

    await waitFor(() => {
      expect(authApi.updateUserApi).toHaveBeenCalledWith(
        expect.objectContaining({ id: 'u1', name: 'Новое имя' }),
      )
      expect(store.getState().users.items[0].name).toBe('Новое имя')
    })
  })

  it('показывает ошибку и не сбрасывает форму при отказе API', async () => {
    vi.mocked(authApi.updateUserApi).mockRejectedValue(new Error('Email уже используется'))
    renderPage()

    const emailInput = screen.getByLabelText(/^почта$/i)
    fireEvent.change(emailInput, { target: { value: 'taken@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /сохранить/i }))

    expect(await screen.findByText(/email уже используется/i)).toBeInTheDocument()
    expect(emailInput).toHaveValue('taken@example.com')
  })
})
