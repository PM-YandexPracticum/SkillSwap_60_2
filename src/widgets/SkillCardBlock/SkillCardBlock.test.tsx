import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SkillCardBlock } from './SkillCardBlock'
import type { SkillCardSkillData } from './types'

const baseSkill: SkillCardSkillData = {
  title: 'Игра на барабанах',
  categoryId: 'art',
  subcategoryId: 'music',
  description: 'Научу основам техники и любимым ритмам.',
  images: ['/img/1.jpg', '/img/2.jpg'],
}

describe('SkillCardBlock', () => {
  beforeEach(() => {
    vi.stubGlobal('URL', {
      ...URL,
      createObjectURL: vi.fn((file: File) => `blob:${file.name}`),
      revokeObjectURL: vi.fn(),
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('рендерит данные навыка и вызывает onProposeExchange по клику', () => {
    const onProposeExchange = vi.fn()

    render(<SkillCardBlock skill={baseSkill} onProposeExchange={onProposeExchange} />)

    expect(screen.getByRole('heading', { name: 'Игра на барабанах' })).toBeInTheDocument()
    expect(screen.getByText('Научу основам техники и любимым ритмам.')).toBeInTheDocument()

    const button = screen.getByRole('button', { name: 'Предложить обмен' })
    fireEvent.click(button)
    expect(onProposeExchange).toHaveBeenCalledTimes(1)
  })

  it('создаёт и очищает object URL для File[]', () => {
    const file1 = new File(['a'], 'photo-1.png', { type: 'image/png' })
    const file2 = new File(['b'], 'photo-2.png', { type: 'image/png' })

    const { unmount } = render(
      <SkillCardBlock
        skill={{ ...baseSkill, images: [file1, file2] }}
        onProposeExchange={vi.fn()}
      />,
    )

    expect(URL.createObjectURL).toHaveBeenCalledTimes(2)

    unmount()

    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:photo-1.png')
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:photo-2.png')
  })

  it('поддерживает пустой массив изображений', () => {
    render(
      <SkillCardBlock
        skill={{ ...baseSkill, images: [] }}
        onProposeExchange={vi.fn()}
      />,
    )

    expect(screen.getByText('Добавьте изображения навыка')).toBeInTheDocument()
  })
})