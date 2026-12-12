import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { IconButton } from './IconButton'
import styles from './IconButton.module.css'

const icon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M12 3v18M3 12h18" />
  </svg>
)

describe('IconButton', () => {
  it('renders the icon, accessible name and button type by default', () => {
    const { container } = render(<IconButton icon={icon} ariaLabel="Открыть меню" />)
    const button = screen.getByRole('button', { name: 'Открыть меню' })

    expect(button).toHaveAttribute('type', 'button')
    expect(button).not.toHaveAttribute('aria-pressed')
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('calls onClick when provided and safely does nothing without it', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const { rerender } = render(<IconButton icon={icon} ariaLabel="Открыть" onClick={onClick} />)
    const button = screen.getByRole('button', { name: 'Открыть' })

    await user.click(button)
    expect(onClick).toHaveBeenCalledOnce()

    rerender(<IconButton icon={icon} ariaLabel="Заглушка" />)
    await user.click(screen.getByRole('button', { name: 'Заглушка' }))
    expect(screen.getByRole('button', { name: 'Заглушка' })).toBeEnabled()
  })

  it('exposes the controlled active state through aria-pressed', () => {
    const { rerender } = render(<IconButton icon={icon} ariaLabel="Избранное" active />)
    const button = screen.getByRole('button', { name: 'Избранное' })

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveClass(styles.isActive)

    rerender(<IconButton icon={icon} ariaLabel="Избранное" active={false} />)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).not.toHaveClass(styles.isActive)
  })

  it('shows the notification indicator only when badge is true', () => {
    const { container, rerender } = render(<IconButton icon={icon} ariaLabel="Уведомления" badge />)

    expect(container.querySelector('[data-notification-badge]')).toBeInTheDocument()
    rerender(<IconButton icon={icon} ariaLabel="Уведомления" />)
    expect(container.querySelector('[data-notification-badge]')).not.toBeInTheDocument()
  })

  it('supports size, background variant and standard button attributes', () => {
    render(
      <IconButton
        icon={icon}
        ariaLabel="Действие"
        size="large"
        variant="outline"
        title="Подсказка"
        className="custom-class"
      />,
    )
    const button = screen.getByRole('button', { name: 'Действие' })

    expect(button).toHaveClass(styles.large, styles.outline, 'custom-class')
    expect(button).toHaveAttribute('title', 'Подсказка')
  })

  it('blocks clicks when disabled and supports submit type', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const { rerender } = render(
      <IconButton icon={icon} ariaLabel="Недоступно" onClick={onClick} disabled />,
    )
    const button = screen.getByRole('button', { name: 'Недоступно' })

    await user.click(button)
    expect(button).toBeDisabled()
    expect(onClick).not.toHaveBeenCalled()

    rerender(<IconButton icon={icon} ariaLabel="Отправить" type="submit" />)
    expect(screen.getByRole('button', { name: 'Отправить' })).toHaveAttribute('type', 'submit')
  })
})
