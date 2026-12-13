import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { SkillsDirectory } from '@/widgets/SkillsDirectory'
import { SkillsFilterBlock } from './SkillsFilterBlock'

const artChildren = subcategories.filter((item) => item.categoryId === 'art')

function Example() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  return (
    <SkillsFilterBlock
      categories={categories}
      subcategories={subcategories}
      selectedIds={selectedIds}
      onToggle={(id) => setSelectedIds((previous) =>
        previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
      )}
    />
  )
}

describe('SkillsFilterBlock', () => {
  it('показывает пять категорий и раскрывает остальные', async () => {
    const user = userEvent.setup()
    render(<Example />)
    expect(screen.getAllByRole('checkbox')).toHaveLength(5)
    await user.click(screen.getByRole('button', { name: 'Все категории' }))
    expect(screen.getAllByRole('checkbox')).toHaveLength(categories.length)
    await user.click(screen.getByRole('button', { name: 'Свернуть' }))
    expect(screen.getAllByRole('checkbox')).toHaveLength(5)
  })

  it('выбирает подкатегорию, всю категорию и снимает выбор', async () => {
    const user = userEvent.setup()
    render(<Example />)
    const parent = screen.getByRole('checkbox', { name: 'Творчество и искусство' })
    const expand = screen.getByRole('button', { name: 'Подкатегории: Творчество и искусство' })
    await user.click(expand)
    await user.click(screen.getByRole('checkbox', { name: 'Музыка и звук' }))
    expect(parent).toBePartiallyChecked()
    await user.click(parent)
    expect(parent).toBeChecked()
    artChildren.forEach(({ name }) => expect(screen.getByRole('checkbox', { name })).toBeChecked())
    await user.click(parent)
    artChildren.forEach(({ name }) => expect(screen.getByRole('checkbox', { name })).not.toBeChecked())
    expect(parent).not.toBeChecked()
  })

  it('сохраняет выбор при сворачивании подкатегорий и общего списка', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Все категории' }))
    const category = categories[5]
    const expandName = `Подкатегории: ${category.name}`
    const child = subcategories.find((item) => item.categoryId === category.id)!
    await user.click(screen.getByRole('button', { name: expandName }))
    await user.click(screen.getByRole('checkbox', { name: child.name }))
    await user.click(screen.getByRole('button', { name: expandName }))
    await user.click(screen.getByRole('button', { name: 'Свернуть' }))
    await user.click(screen.getByRole('button', { name: 'Все категории' }))
    expect(screen.getByRole('checkbox', { name: category.name })).toBePartiallyChecked()
    await user.click(screen.getByRole('button', { name: expandName }))
    expect(screen.getByRole('checkbox', { name: child.name })).toBeChecked()
  })

  it('использует переданные данные и значения, а не глобальный справочник', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    const category = { id: 'custom', name: 'Другая категория' }
    const child = { id: 'child', name: 'Другой навык', categoryId: 'custom' }
    const { rerender } = render(<SkillsFilterBlock categories={[category]} subcategories={[child]} selectedIds={['child']} onToggle={onToggle} />)
    expect(screen.getByRole('checkbox', { name: category.name })).toBeChecked()
    expect(screen.queryByRole('button', { name: 'Все категории' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: `Подкатегории: ${category.name}` }))
    await user.click(screen.getByRole('checkbox', { name: child.name }))
    expect(onToggle).toHaveBeenCalledWith('child')
    rerender(<SkillsFilterBlock categories={[category]} subcategories={[child]} selectedIds={[]} onToggle={onToggle} />)
    expect(screen.getByRole('checkbox', { name: child.name })).not.toBeChecked()
  })

  it('не показывает кнопку раскрытия для пустого списка', () => {
    render(<SkillsFilterBlock categories={[]} subcategories={[]} selectedIds={[]} onToggle={vi.fn()} />)
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Все категории' })).not.toBeInTheDocument()
  })

  it.each(['page', 'dropdown'] as const)('сохраняет обычный режим SkillsDirectory: %s', (variant) => {
    render(<SkillsDirectory variant={variant} />)
    expect(screen.getByRole('heading', { name: 'Бизнес и карьера' })).toBeInTheDocument()
    expect(screen.getByText('Музыка и звук')).toBeInTheDocument()
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })
})
