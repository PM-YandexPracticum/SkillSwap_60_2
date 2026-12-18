import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AppRouter } from '@/components/app/providers/RouterProvider'
import { fetchUserById } from '@/api/users'
import { getAuthUser, saveAuthUser } from '@/features/auth/model/authUtils'
import type { User } from '@/shared/types'
import illustration404 from '@/shared/assets/images/error-404.svg'
import illustration500 from '@/shared/assets/images/error-500.svg'

vi.mock('@/api/users', () => ({ fetchUserById: vi.fn() }))

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.resetAllMocks()
  window.history.replaceState(null, '', '/')
})

describe('Error pages', () => {
  it.each([
    {
      path: '/unknown-page',
      title: 'Страница не найдена',
      code: '404',
      description:
        'К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже',
      image: illustration404,
    },
    {
      path: '/500',
      title: 'На сервере произошла ошибка',
      code: '500',
      description: 'Попробуйте позже или вернитесь на главную страницу',
      image: illustration500,
    },
  ])('renders the $code page at $path', async ({ path, title, code, description, image }) => {
    window.history.replaceState(null, '', path)
    render(<AppRouter />)

    const main = within(await screen.findByRole('main'))
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(main.getByRole('heading', { name: title })).toBeInTheDocument()
    expect(main.getByText(description)).toBeInTheDocument()
    expect(main.getByRole('img', { name: `Монитор с ошибкой ${code}` })).toHaveAttribute(
      'src',
      image,
    )
    fireEvent.click(main.getByRole('button', { name: 'Сообщить об ошибке' }))
    fireEvent.click(main.getByRole('button', { name: 'На главную' }))
    expect(window.location.pathname).toBe(path)
  })

  it('uses the saved user in Header and handles logout', async () => {
    const user: User = {
      id: 'u1',
      name: 'Мария',
      email: 'maria@example.com',
      cityId: 'moscow',
      birthDate: '2000-01-01',
      gender: 'female',
      avatarUrl: '/avatars/maria.jpg',
      aboutMe: '',
      learningSubcategoryIds: [],
      createdAt: '2025-01-01',
    }
    saveAuthUser({ id: user.id, name: user.name, email: user.email })
    vi.mocked(fetchUserById).mockResolvedValue(user)
    window.history.replaceState(null, '', '/unknown-page')
    render(<AppRouter />)

    fireEvent.click(await screen.findByRole('button', { name: user.name }))
    fireEvent.click(screen.getByRole('button', { name: 'Выйти из аккаунта' }))
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument()
    expect(getAuthUser()).toBeNull()
  })

  it('keeps the server error page available when the user request fails', async () => {
    saveAuthUser({ id: 'u1', name: 'Мария', email: 'maria@example.com' })
    vi.mocked(fetchUserById).mockRejectedValue(new Error('Server error'))
    window.history.replaceState(null, '', '/500')
    render(<AppRouter />)

    expect(
      await screen.findByRole('heading', { name: 'На сервере произошла ошибка' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument()
  })
})
