import type { Category, SubCategory } from '@/entities/categories/model/types'
import type { City } from '@/entities/city'
import { CityFilterBlock } from '@/components/ui/CityFilterBlock'
import { GenderRadio, type GenderRadioValue } from '@/components/ui/GenderRadio'
import { SkillsFilterBlock } from '@/components/ui/SkillsFilterBlock'
import { SkillTypeRadio, type SkillTypeRadioValue } from '@/components/ui/SkillTypeRadio'
import styles from './FiltersPanel.module.css'

export interface FiltersPanelProps {
  activeCount?: number
  onReset: () => void

  skillType?: SkillTypeRadioValue
  onSkillTypeChange: (value: SkillTypeRadioValue) => void
  skillTypeName?: string

  categories: readonly Category[]
  subcategories: readonly SubCategory[]
  selectedSkillIds: readonly string[]
  onToggleSkill: (id: string) => void
  onToggleSkillGroup?: (ids: readonly string[]) => void

  gender?: GenderRadioValue
  onGenderChange: (value: GenderRadioValue) => void
  genderName?: string

  cities: readonly City[]
  selectedCityIds: readonly string[]
  onToggleCity: (id: City['id']) => void

  className?: string
}

function getActiveFiltersCount({
  skillType = 'all',
  selectedSkillIds,
  gender = 'all',
  selectedCityIds,
}: Pick<
  FiltersPanelProps,
  'skillType' | 'selectedSkillIds' | 'gender' | 'selectedCityIds'
>): number {
  let count = 0
  if (skillType !== 'all') count += 1
  count += selectedSkillIds.length
  if (gender !== 'all') count += 1
  count += selectedCityIds.length
  return count
}

export function FiltersPanel({
  activeCount,
  onReset,
  skillType = 'all',
  onSkillTypeChange,
  skillTypeName,
  categories,
  subcategories,
  selectedSkillIds,
  onToggleSkill,
  onToggleSkillGroup,
  gender = 'all',
  onGenderChange,
  genderName,
  cities,
  selectedCityIds,
  onToggleCity,
  className,
}: FiltersPanelProps) {
  const count =
    activeCount ??
    getActiveFiltersCount({
      skillType,
      selectedSkillIds,
      gender,
      selectedCityIds,
    })
  const hasActiveFilters = count > 0

  return (
    <aside
      aria-label="Фильтры"
      className={className ? `${styles.panel} ${className}` : styles.panel}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>
          {hasActiveFilters ? `Фильтры (${count})` : 'Фильтры'}
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            className={styles.resetButton}
            onClick={onReset}
          >
            <span className={styles.resetTitle}>Сбросить</span>
            <span className={styles.resetIcon} aria-hidden="true">
              ×
            </span>
          </button>
        )}
      </div>

      <div className={styles.sections}>
        <SkillTypeRadio
          name={skillTypeName}
          value={skillType}
          onChange={onSkillTypeChange}
        />

        <SkillsFilterBlock
          categories={categories}
          subcategories={subcategories}
          selectedIds={selectedSkillIds}
          onToggle={onToggleSkill}
          onToggleGroup={onToggleSkillGroup}
        />

        <GenderRadio
          name={genderName}
          value={gender}
          onChange={onGenderChange}
        />

        <CityFilterBlock
          cities={cities}
          selectedIds={selectedCityIds}
          onToggle={onToggleCity}
        />
      </div>
    </aside>
  )
}