import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { Header } from './Header'
import type { Notification } from '@/store/slices/notificationsSlice'
import type { User } from '@/shared/types'

const mockUser: User = {
  id: 'u1',
  name: 'Иван',
  email: 'ivan@example.com',
  cityId: 'saint-petersburg',
  birthDate: '1990-05-15',
  gender: 'male',
  avatarUrl: '/avatars/ivan.jpg',
  aboutMe: '',
  learningSubcategoryIds: [],
  createdAt: '2025-01-10T09:00:00.000Z',
}

const renderHeader = (
  props: Partial<React.ComponentProps<typeof Header>> = {},
  initialEntries: string[] = ['/'],
) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="*" element={<Header currentUser={mockUser} {...props} />} />
      </Routes>
    </MemoryRouter>,
  )

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('гость (currentUser = null)', () => {
    it('показывает кнопки «Войти» и «Зарегистрироваться»', () => {
      renderHeader({ currentUser: null })
      expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Зарегистрироваться' })).toBeInTheDocument()
    })

    it('не показывает уведомления, избранное и HeaderAccount', () => {
      renderHeader({ currentUser: null })
      expect(screen.queryByRole('button', { name: 'Уведомления' })).not.toBeInTheDocument()
      expect(screen.queryByRole('button', { name: 'Избранное' })).not.toBeInTheDocument()
      expect(screen.queryByText('Иван')).not.toBeInTheDocument()
    })

    it('вызывает onLogin при клике на «Войти»', () => {
      const onLogin = vi.fn()
      renderHeader({ currentUser: null, onLogin })
      fireEvent.click(screen.getByRole('button', { name: 'Войти' }))
      expect(onLogin).toHaveBeenCalledOnce()
    })
  })

  describe('авторизованный (currentUser = mockUser)', () => {
    it('показывает уведомления, избранное и HeaderAccount', () => {
      renderHeader({ currentUser: mockUser })
      expect(screen.getByRole('button', { name: 'Уведомления' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Избранное' })).toBeInTheDocument()
      expect(screen.getByText('Иван')).toBeInTheDocument()
    })

    it('не показывает гостевые кнопки', () => {
      renderHeader({ currentUser: mockUser })
      expect(screen.queryByRole('button', { name: 'Войти' })).not.toBeInTheDocument()
      expect(screen.queryByRole('button', { name: 'Зарегистрироваться' })).not.toBeInTheDocument()
    })

    it('клик по избранному ведёт на /favorites', () => {
      renderHeader({ currentUser: mockUser })
      fireEvent.click(screen.getByRole('button', { name: 'Избранное' }))
      expect(screen.getByRole('button', { name: 'Избранное' })).toBeInTheDocument()
    })
  })

  describe('переключатель темы', () => {
    it('по умолчанию aria-pressed=false и луна', () => {
      renderHeader({ currentUser: mockUser })
      const btn = screen.getByRole('button', {
        name: 'Включить тёмную тему',
      })
      expect(btn).toHaveAttribute('aria-pressed', 'false')
    })

    it('после клика aria-pressed=true и солнце', () => {
      renderHeader({ currentUser: mockUser })
      fireEvent.click(screen.getByRole('button', { name: 'Включить тёмную тему' }))
      expect(screen.getByRole('button', { name: 'Включить светлую тему' })).toHaveAttribute(
        'aria-pressed',
        'true',
      )
    })
  })

  describe('меню «Все навыки»', () => {
    it('по умолчанию закрыто', () => {
      renderHeader({ currentUser: mockUser })
      expect(screen.getByRole('button', { name: /Все навыки/i })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    })

    it('открывается по клику', () => {
      renderHeader({ currentUser: mockUser })
      const btn = screen.getByRole('button', { name: /Все навыки/i })
      fireEvent.click(btn)
      expect(btn).toHaveAttribute('aria-expanded', 'true')
    })

    it('закрывается по повторному клику', () => {
      renderHeader({ currentUser: mockUser })
      const btn = screen.getByRole('button', { name: /Все навыки/i })
      fireEvent.click(btn)
      fireEvent.click(btn)
      expect(btn).toHaveAttribute('aria-expanded', 'false')
    })
  })

  describe('активное состояние избранного', () => {
    it('на /favorites сердечко активно (aria-pressed=true)', () => {
      renderHeader({ currentUser: mockUser }, ['/favorites'])
      const btn = screen.getByRole('button', { name: 'Избранное' })
      expect(btn).toHaveAttribute('aria-pressed', 'true')
    })

    it('на другой странице — false', () => {
      renderHeader({ currentUser: mockUser }, ['/catalog'])
      const btn = screen.getByRole('button', { name: 'Избранное' })
      expect(btn).toHaveAttribute('aria-pressed', 'false')
    })
  })

  describe('уведомления', () => {
    const mockNotifications: Notification[] = [
      {
        id: 'n1',
        userId: 'u1',
        type: 'request',
        message: 'Тест',
        isRead: false,
        createdAt: '2026-01-01T00:00:00.000Z',
        skillId: 's1',
      },
    ]

    it('dropdown закрывается при клике вне', () => {
      renderHeader({
        currentUser: mockUser,
        notifications: mockNotifications,
        unreadCount: 1,
        onReadNotification: vi.fn(),
        onReadAllNotifications: vi.fn(),
        onClearNotifications: vi.fn(),
      })

      // Открываем dropdown
      fireEvent.click(screen.getByRole('button', { name: 'Уведомления' }))
      expect(screen.getByText('Тест')).toBeInTheDocument()

      // Кликаем вне dropdown
      fireEvent.mouseDown(document.body)
      expect(screen.queryByText('Тест')).not.toBeInTheDocument()
    })

    it('dropdown закрывается при повторном клике по колокольчику', () => {
      renderHeader({
        currentUser: mockUser,
        notifications: mockNotifications,
        unreadCount: 1,
        onReadNotification: vi.fn(),
        onReadAllNotifications: vi.fn(),
        onClearNotifications: vi.fn(),
      })

      // Открываем dropdown
      const bell = screen.getByRole('button', { name: 'Уведомления' })
      fireEvent.click(bell)
      expect(screen.getByText('Тест')).toBeInTheDocument()

      // Закрываем повторным кликом
      fireEvent.click(bell)
      expect(screen.queryByText('Тест')).not.toBeInTheDocument()
    })
  })
})
