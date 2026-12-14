import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FilterChip } from './FilterChip'

describe('FilterChip', () => {
  it('отображает текст и вызывает onDelete только по кнопке', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<FilterChip label="Москва" onDelete={onDelete} />)
    await user.click(screen.getByText('Москва'))
    expect(onDelete).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Удалить фильтр: Москва' }))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it('поддерживает удаление с клавиатуры без отправки формы', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<FilterChip label="Английский" onDelete={onDelete} />)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('type', 'button')
    await user.tab()
    expect(button).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(onDelete).toHaveBeenCalledTimes(1)
  })
})
