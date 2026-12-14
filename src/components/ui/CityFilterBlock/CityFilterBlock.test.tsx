import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { cities } from '@/entities/city'
import { CityFilterBlock } from './CityFilterBlock'

describe('CityFilterBlock', () => {
  it('показывает пять городов, раскрывает справочник и сохраняет скрытый выбор', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(<CityFilterBlock cities={cities} selectedIds={['samara']} onToggle={onToggle} />)

    expect(screen.getAllByRole('checkbox')).toHaveLength(5)
    const toggle = screen.getByRole('button', { name: 'Все города' })
    expect(toggle).toHaveAttribute('type', 'button')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(screen.getAllByRole('checkbox')).toHaveLength(cities.length)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('checkbox', { name: 'Самара' })).toBeChecked()
    await user.click(screen.getByRole('button', { name: 'Свернуть' }))
    expect(screen.getAllByRole('checkbox')).toHaveLength(5)
    await user.click(screen.getByRole('button', { name: 'Все города' }))
    expect(screen.getByRole('checkbox', { name: 'Самара' })).toBeChecked()
    expect(onToggle).not.toHaveBeenCalled()
  })

  it('передаёт ID при выборе и снятии выбора, поддерживает несколько городов', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    const props = { cities, onToggle, selectedIds: ['kazan'] }
    const { rerender } = render(<CityFilterBlock {...props} />)
    await user.click(screen.getByRole('checkbox', { name: 'Москва' }))
    expect(onToggle).toHaveBeenLastCalledWith('moscow')
    rerender(<CityFilterBlock {...props} selectedIds={['kazan', 'moscow']} />)
    expect(screen.getAllByRole('checkbox', { checked: true })).toHaveLength(2)
    await user.click(screen.getByRole('checkbox', { name: 'Казань' }))
    expect(onToggle).toHaveBeenLastCalledWith('kazan')
  })

  it.each([0, 5])('не показывает кнопку раскрытия при %i городах', (count) => {
    render(<CityFilterBlock cities={cities.slice(0, count)} selectedIds={[]} onToggle={vi.fn()} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryAllByRole('checkbox')).toHaveLength(count)
  })
})
