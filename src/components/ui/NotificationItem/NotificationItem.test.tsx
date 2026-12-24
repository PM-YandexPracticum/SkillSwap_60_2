import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { NotificationItem, type NotificationData } from './index'

const notification: NotificationData = {
  id: 'n1',
  userId: 'u1',
  skillId: 's1',
  title: 'Вы предложили обмен Ивану',
  description: 'Перейдите на страницу навыка',
  date: 'сегодня',
  isRead: false,
}

describe('NotificationItem', () => {
  it('renders the notification without close and passes the two different ids', () => {
    const onRead = vi.fn()
    const onNavigate = vi.fn()
    render(<NotificationItem notification={notification} onRead={onRead} onNavigate={onNavigate} />)
    expect(screen.getByText(notification.title)).toBeInTheDocument()
    expect(screen.getByText('сегодня')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Закрыть уведомление' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Перейти' }))
    expect(onRead).toHaveBeenCalledWith('n1')
    expect(onNavigate).toHaveBeenCalledWith('s1')
  })

  it('hides the action after the parent marks the notification as read', () => {
    render(<NotificationItem notification={{ ...notification, isRead: true }} onRead={vi.fn()} onNavigate={vi.fn()} />)
    expect(screen.getByText(notification.title)).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
