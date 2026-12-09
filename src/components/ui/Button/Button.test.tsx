import { fireEvent, render, screen } from '@testing-library/react'
import type { FormEvent } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './index'
import styles from './Button.module.css'

describe('Button', () => {
  it('renders its children and uses the primary variant by default', () => {
    render(<Button>Продолжить</Button>)

    const button = screen.getByRole('button', { name: 'Продолжить' })

    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(styles.primary)
  })

  it('supports the outline variant', () => {
    render(<Button variant="outline">Войти</Button>)

    expect(screen.getByRole('button', { name: 'Войти' })).toHaveClass(styles.outline)
  })

  it('passes native button props and handles clicks', () => {
    const handleClick = vi.fn()

    render(
      <Button aria-label="Открыть профиль" name="profile" onClick={handleClick}>
        <span aria-hidden="true">+</span>
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Открыть профиль' })

    expect(button).toHaveAttribute('name', 'profile')
    fireEvent.click(button)
    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('can submit a form when type is explicitly set to submit', () => {
    const handleSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
    })

    render(
      <form onSubmit={handleSubmit}>
        <Button type="submit">Отправить</Button>
      </form>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Отправить' }))

    expect(handleSubmit).toHaveBeenCalledOnce()
  })

  it('does not handle clicks while disabled', () => {
    const handleClick = vi.fn()

    render(
      <Button disabled onClick={handleClick}>
        Недоступно
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Недоступно' })

    expect(button).toBeDisabled()
    fireEvent.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })
})
