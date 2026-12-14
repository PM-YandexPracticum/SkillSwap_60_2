import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { HeaderAccountMenu } from './index'

describe('HeaderAccountMenu', () => {
  it('links to the profile by default', () => {
    render(<MemoryRouter><HeaderAccountMenu onLogout={vi.fn()} /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Личный кабинет' })).toHaveAttribute('href', '/profile')
  })

  it('uses a supplied address and calls external handlers', () => {
    const onLogout = vi.fn()
    const onProfileClick = vi.fn()
    render(<MemoryRouter><HeaderAccountMenu profileUrl="/custom-profile"
      onLogout={onLogout} onProfileClick={onProfileClick} /></MemoryRouter>)
    const link = screen.getByRole('link', { name: 'Личный кабинет' })
    expect(link).toHaveAttribute('href', '/custom-profile')
    fireEvent.click(link)
    expect(onProfileClick).toHaveBeenCalledOnce()
    fireEvent.click(screen.getByRole('button', { name: 'Выйти из аккаунта' }))
    expect(onLogout).toHaveBeenCalledOnce()
  })
})
