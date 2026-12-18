import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { cities } from '@/entities/city'
import { FiltersPanel } from './FiltersPanel'

function renderPanel(overrides: Partial<Parameters<typeof FiltersPanel>[0]> = {}) {
  const onReset = vi.fn()
  const onSkillTypeChange = vi.fn()
  const onToggleSkill = vi.fn()
  const onGenderChange = vi.fn()
  const onToggleCity = vi.fn()

  render(
    <FiltersPanel
      onReset={onReset}
      onSkillTypeChange={onSkillTypeChange}
      categories={categories}
      subcategories={subcategories}
      selectedSkillIds={[]}
      onToggleSkill={onToggleSkill}
      onGenderChange={onGenderChange}
      cities={cities}
      selectedCityIds={[]}
      onToggleCity={onToggleCity}
      {...overrides}
    />,
  )

  return { onReset, onSkillTypeChange, onToggleSkill, onGenderChange, onToggleCity }
}

describe('FiltersPanel', () => {
  it('показывает заголовок без счётчика и скрывает кнопку сброса при отсутствии фильтров', () => {
    renderPanel()

    expect(screen.getByRole('heading', { name: 'Фильтры' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /сбросить/i })).not.toBeInTheDocument()
  })

  it('показывает счётчик и вызывает onReset при клике на «Сбросить»', async () => {
    const user = userEvent.setup()
    const { onReset } = renderPanel({
      skillType: 'learn',
      selectedSkillIds: ['music-and-sound'],
    })

    expect(screen.getByRole('heading', { name: 'Фильтры (2)' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /сбросить/i }))
    expect(onReset).toHaveBeenCalledTimes(1)
  })

  it('прокидывает изменения в дочерние блоки фильтров', async () => {
    const user = userEvent.setup()
    const { onSkillTypeChange, onToggleSkill, onGenderChange, onToggleCity } = renderPanel()

    await user.click(screen.getByRole('radio', { name: 'Могу научить' }))
    expect(onSkillTypeChange).toHaveBeenCalledWith('teach')

    await user.click(screen.getByRole('checkbox', { name: 'Бизнес и карьера' }))
    expect(onToggleSkill).toHaveBeenCalled()

    await user.click(screen.getByRole('radio', { name: 'Женский' }))
    expect(onGenderChange).toHaveBeenCalledWith('female')

    await user.click(screen.getByRole('checkbox', { name: cities[0].name }))
    expect(onToggleCity).toHaveBeenCalledWith(cities[0].id)
  })
})