import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import defaultAvatar from '@/shared/assets/images/default-avatar.svg'
import { HeaderAccountButton } from './index'

describe('HeaderAccountButton', () => {
  it('makes the name and avatar parts of a single button', () => {
    const onClick = vi.fn()
    render(<HeaderAccountButton name="Мария" isOpen={false} onClick={onClick} />)
    const button = screen.getByRole('button', { name: 'Мария' })
    const image = button.querySelector('img')!
    expect(image).toHaveAttribute('src', defaultAvatar)
    expect(button).toHaveAttribute('type', 'button')
    fireEvent.click(screen.getByText('Мария'))
    fireEvent.click(image)
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('reflects the supplied open state and photo', () => {
    render(<HeaderAccountButton name="Мария" avatarUrl="/avatars/maria.jpg"
      isOpen onClick={vi.fn()} menuId="account-menu" />)
    const button = screen.getByRole('button', { name: 'Мария' })
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAttribute('aria-controls', 'account-menu')
    expect(button.querySelector('img')).toHaveAttribute('src', '/avatars/maria.jpg')
  })
})
