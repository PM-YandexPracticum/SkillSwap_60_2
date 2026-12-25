import { useState } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { NotificationData } from '@/components/ui/NotificationItem'
import { NotificationDropdown } from './NotificationDropdown'

const notifications: NotificationData[] = [
  { id: 'n1', userId: 'u1', skillId: 's1', title: 'Новое', isRead: false },
  { id: 'n2', userId: 'u2', title: 'Старое', isRead: true },
]

describe('NotificationDropdown', () => {
  it('separates notifications and delegates section actions', () => {
    const onReadAll = vi.fn()
    const onClear = vi.fn()
    render(
      <NotificationDropdown
        notifications={notifications}
        onRead={vi.fn()}
        onNavigate={vi.fn()}
        onReadAll={onReadAll}
        onClear={onClear}
        onClose={vi.fn()}
      />,
    )
    expect(within(screen.getByRole('region', { name: 'Новые уведомления' })).getByText('Новое')).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'Просмотренные' })).getByText('Старое')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Прочитать все' }))
    fireEvent.click(screen.getByRole('button', { name: 'Очистить' }))
    expect(onReadAll).toHaveBeenCalledOnce()
    expect(onClear).toHaveBeenCalledOnce()
  })

  it('shows a placeholder in each empty section', () => {
    render(
      <NotificationDropdown
        notifications={[]}
        onRead={vi.fn()}
        onNavigate={vi.fn()}
        onReadAll={vi.fn()}
        onClear={vi.fn()}
        onClose={vi.fn()}
      />,
    )
    expect(screen.getAllByText('Нет уведомлений')).toHaveLength(2)
  })

  it('moves an item when the parent updates its state, reads all and clears read items', () => {
    const onNavigate = vi.fn()
    function Example() {
      const [items, setItems] = useState([...notifications, { id: 'n3', userId: 'u3', title: 'Ещё одно', isRead: false }])
      return (
        <NotificationDropdown
          notifications={items}
          onNavigate={onNavigate}
          onRead={(id) =>
            setItems((prev) =>
              prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
            )
          }
          onReadAll={() => setItems((prev) => prev.map((item) => ({ ...item, isRead: true })))}
          onClear={() => setItems((prev) => prev.filter((item) => !item.isRead))}
          onClose={vi.fn()}
        />
      )
    }
    render(<Example />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Перейти' })[0])
    expect(onNavigate).toHaveBeenCalledWith('s1')
    expect(within(screen.getByRole('region', { name: 'Новые уведомления' })).queryByText('Новое')).not.toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'Просмотренные' })).getByText('Новое')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Прочитать все' }))
    expect(within(screen.getByRole('region', { name: 'Новые уведомления' })).getByText('Нет уведомлений')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Очистить' }))
    expect(screen.getAllByText('Нет уведомлений')).toHaveLength(2)
  })

  describe('закрытие по клику вне', () => {
    it('вызывает onClose при клике вне dropdown', () => {
      const onClose = vi.fn()
      render(
        <div>
          <NotificationDropdown
            notifications={notifications}
            onRead={vi.fn()}
            onNavigate={vi.fn()}
            onReadAll={vi.fn()}
            onClear={vi.fn()}
            onClose={onClose}
          />
          <div data-testid="outside">Вне dropdown</div>
        </div>,
      )

      fireEvent.mouseDown(document.body)
      expect(onClose).toHaveBeenCalledOnce()
    })
  })
})
