import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { GenderRadio } from './GenderRadio'

describe('GenderRadio', () => {
  it('выбирает значение «Не имеет значения» по умолчанию', () => {
    render(<GenderRadio onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'Не имеет значения' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Мужской' })).not.toBeChecked()
    expect(screen.getByRole('radio', { name: 'Женский' })).not.toBeChecked()
  })

  it('вызывает onChange и обновляет выбор в неконтролируемом режиме', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<GenderRadio onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Женский' }))

    expect(onChange).toHaveBeenCalledWith('female')
    expect(screen.getByRole('radio', { name: 'Женский' })).toBeChecked()
  })

  it('отображает значение, переданное через value', () => {
    render(<GenderRadio value="male" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'Мужской' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Не имеет значения' })).not.toBeChecked()
  })

  it('показывает заголовок и доступное название группы', () => {
    render(<GenderRadio onChange={vi.fn()} />)

    expect(screen.getByText('Пол автора')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Пол автора' })).toBeInTheDocument()
  })
})
