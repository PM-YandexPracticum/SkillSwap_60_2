import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import defaultAvatar from '@/shared/assets/images/default-avatar.svg'
import { Avatar } from './index'
import styles from './Avatar.module.css'

describe('Avatar', () => {
  it.each(['small', 'large'] as const)('renders a photo and fallback in %s size', (size) => {
    const { rerender } = render(<Avatar src="/avatars/maria.jpg" alt="Мария" size={size} />)
    const image = screen.getByRole('img', { name: 'Мария' })
    expect(image).toHaveAttribute('src', '/avatars/maria.jpg')
    expect(image).toHaveClass(styles[size])
    rerender(<Avatar alt="Мария" size={size} />)
    expect(screen.getByRole('img', { name: 'Мария' })).toHaveAttribute('src', defaultAvatar)
    expect(screen.getByRole('img', { name: 'Мария' })).toHaveClass(styles[size])
  })

  it('uses the fallback for a broken photo and accepts a new URL', () => {
    const { rerender } = render(<Avatar src="/broken.jpg" />)
    fireEvent.error(screen.getByRole('img'))
    expect(screen.getByRole('img')).toHaveAttribute('src', defaultAvatar)
    rerender(<Avatar src="/avatars/maria.jpg" />)
    expect(screen.getByRole('img')).toHaveAttribute('src', '/avatars/maria.jpg')
  })

  it('uses the fallback for an empty URL and defaults to small', () => {
    render(<Avatar src="  " />)
    expect(screen.getByRole('img')).toHaveAttribute('src', defaultAvatar)
    expect(screen.getByRole('img')).toHaveClass(styles.small)
  })
})
