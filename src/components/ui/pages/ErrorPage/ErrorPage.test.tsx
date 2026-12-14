import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ErrorPage } from './ErrorPage'

describe('ErrorPage', () => {
  it('renders the error illustration, text and actions', () => {
    render(
      <ErrorPage
        image="/error.svg"
        title="Страница не найдена"
        description="Похоже, такой страницы не существует."
        primaryAction={{ label: 'На главную', onClick: vi.fn() }}
        secondaryAction={{ label: 'Сообщить об ошибке', onClick: vi.fn() }}
      />,
    )

    expect(screen.getByRole('img')).toHaveAttribute('src', '/error.svg')
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument()
    expect(screen.getByText('Похоже, такой страницы не существует.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'На главную' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Сообщить об ошибке' })).toBeInTheDocument()
  })

  it('handles both action clicks', () => {
    const handlePrimaryAction = vi.fn()
    const handleSecondaryAction = vi.fn()

    render(
      <ErrorPage
        image="/error.svg"
        title="Ошибка сервера"
        description="Мы уже устраняем проблему."
        primaryAction={{ label: 'На главную', onClick: handlePrimaryAction }}
        secondaryAction={{ label: 'Сообщить об ошибке', onClick: handleSecondaryAction }}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'На главную' }))
    fireEvent.click(screen.getByRole('button', { name: 'Сообщить об ошибке' }))

    expect(handlePrimaryAction).toHaveBeenCalledOnce()
    expect(handleSecondaryAction).toHaveBeenCalledOnce()
  })

  it('renders the secondary action before the primary action', () => {
    render(
      <ErrorPage
        image="/error.svg"
        title="Страница не найдена"
        description="Похоже, такой страницы не существует."
        primaryAction={{ label: 'На главную', onClick: vi.fn() }}
        secondaryAction={{ label: 'Сообщить об ошибке', onClick: vi.fn() }}
      />,
    )

    const buttons = screen.getAllByRole('button')

    expect(buttons[0]).toHaveTextContent('Сообщить об ошибке')
    expect(buttons[1]).toHaveTextContent('На главную')
  })
})
