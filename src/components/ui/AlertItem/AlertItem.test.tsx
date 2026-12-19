import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AlertItem } from './AlertItem'

describe('AlertItem', () => {
  it('renders only the supplied content and actions', () => {
    const { rerender } = render(<AlertItem icon={<span />} title="Обмен" />)
    expect(screen.getByText('Обмен')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    rerender(<AlertItem icon={<span />} title="Обмен" description="Детали" date="сегодня" />)
    expect(screen.getByText('Детали')).toBeInTheDocument()
    expect(screen.getByText('сегодня')).toBeInTheDocument()
  })

  it('passes the user id and invokes close independently', () => {
    const onClick = vi.fn()
    const onClose = vi.fn()
    render(<AlertItem icon={<span />} title="Обмен" action={{ userId: 'u1', onClick }} onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Перейти' }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(onClick).toHaveBeenCalledWith('u1')
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть уведомление' }))
    expect(onClose).toHaveBeenCalledOnce()
    expect(onClick).toHaveBeenCalledOnce()
  })
})
