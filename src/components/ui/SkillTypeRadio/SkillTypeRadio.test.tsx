import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SkillTypeRadio } from './SkillTypeRadio'

describe('SkillTypeRadio', () => {
  it('выбирает значение «Всё» по умолчанию', () => {
    render(<SkillTypeRadio onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'Всё' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Хочу научиться' })).not.toBeChecked()
    expect(screen.getByRole('radio', { name: 'Могу научить' })).not.toBeChecked()
  })

  it('вызывает onChange и обновляет выбор в неконтролируемом режиме', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<SkillTypeRadio onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Хочу научиться' }))

    expect(onChange).toHaveBeenCalledWith('learn')
    expect(screen.getByRole('radio', { name: 'Хочу научиться' })).toBeChecked()
  })

  it('отображает значение, переданное через value', () => {
    render(<SkillTypeRadio value="teach" onChange={vi.fn()} />)

    expect(screen.getByRole('radio', { name: 'Могу научить' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Всё' })).not.toBeChecked()
  })

  it('предоставляет доступное название группе радиокнопок', () => {
    render(<SkillTypeRadio onChange={vi.fn()} />)

    expect(screen.getByRole('group', { name: 'Тип навыка' })).toBeInTheDocument()
  })
})
