import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Toast } from './Toast'
import styles from '../AlertItem/AlertItem.module.css'

describe('Toast', () => {
  it('uses the toast variant, shows the title and forwards both actions', () => {
    const onNavigate = vi.fn()
    const onClose = vi.fn()
    const { container } = render(
      <Toast title="Вы предложили обмен Ивану" userId="u1" onNavigate={onNavigate} onClose={onClose} />,
    )
    expect(container.firstElementChild).toHaveClass(styles.toast)
    expect(screen.getByText('Вы предложили обмен Ивану')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Перейти' }))
    expect(onNavigate).toHaveBeenCalledWith('u1')
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть уведомление' }))
    expect(onClose).toHaveBeenCalledOnce()
  })
})
