import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Section } from './Section'

describe('Section', () => {
  it('renders title, count and content', () => {
    render(
      <Section title="Популярное" count={12}>
        <div>Карточки секции</div>
      </Section>,
    )

    expect(screen.getByRole('heading', { name: 'Популярное 12' })).toBeInTheDocument()
    expect(screen.getByText('Карточки секции')).toBeInTheDocument()
  })

  it('renders and handles an optional action', () => {
    const handleAction = vi.fn()

    render(
      <Section
        title="Новое"
        action={{ label: 'Смотреть все', onClick: handleAction }}
      >
        <div>Карточки</div>
      </Section>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Смотреть все' }))

    expect(handleAction).toHaveBeenCalledOnce()
  })

  it('renders sorting options and reports the selected value', () => {
    const handleChange = vi.fn()

    render(
      <Section
        title="Подходящие предложения"
        sort={{
          label: 'Сортировка',
          value: 'newest',
          options: [
            { value: 'newest', label: 'Сначала новые' },
            { value: 'oldest', label: 'Сначала старые' },
            { value: 'popular', label: 'Сначала популярные' },
          ],
          onChange: handleChange,
        }}
      >
        <div>Карточки</div>
      </Section>,
    )

    const select = screen.getByRole('combobox', { name: 'Сортировка' })

    expect(select).toHaveValue('newest')
    expect(screen.getByRole('option', { name: 'Сначала популярные' })).toBeInTheDocument()

    fireEvent.change(select, { target: { value: 'popular' } })
    expect(handleChange).toHaveBeenCalledWith('popular')
  })
})
