import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { HeaderAccount } from './index'

function Location() {
  return <span data-testid="location">{useLocation().pathname}</span>
}

function setup() {
  const onLogout = vi.fn()
  render(
    <MemoryRouter>
      <HeaderAccount name="Мария" avatarUrl="/avatars/maria.jpg" onLogout={onLogout} />
      <button type="button">Снаружи</button>
      <Location />
    </MemoryRouter>,
  )
  return { onLogout, trigger: screen.getByRole('button', { name: 'Мария' }) }
}

const getMenu = () => screen.queryByRole('navigation', { name: 'Меню аккаунта' })

describe('HeaderAccount', () => {
  it('opens by name or avatar and closes on repeated click', () => {
    const { trigger } = setup()
    expect(getMenu()).not.toBeInTheDocument()
    fireEvent.click(screen.getByText('Мария'))
    expect(getMenu()).toBeInTheDocument()
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(trigger.querySelector('img')!)
    expect(getMenu()).not.toBeInTheDocument()
    fireEvent.click(trigger.querySelector('img')!)
    expect(getMenu()).toBeInTheDocument()
  })

  it('closes on an outside click', () => {
    const { trigger } = setup()
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole('button', { name: 'Снаружи' }))
    expect(getMenu()).not.toBeInTheDocument()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes on Escape and returns keyboard focus', () => {
    const { trigger } = setup()
    fireEvent.click(trigger)
    screen.getByRole('link', { name: 'Личный кабинет' }).focus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(getMenu()).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('navigates to the profile and closes the menu', () => {
    const { trigger } = setup()
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole('link', { name: 'Личный кабинет' }))
    expect(screen.getByTestId('location')).toHaveTextContent('/profile')
    expect(getMenu()).not.toBeInTheDocument()
  })

  it('calls the logout handler once and closes the menu', () => {
    const { trigger, onLogout } = setup()
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole('button', { name: 'Выйти из аккаунта' }))
    expect(onLogout).toHaveBeenCalledOnce()
    expect(getMenu()).not.toBeInTheDocument()
  })
})
