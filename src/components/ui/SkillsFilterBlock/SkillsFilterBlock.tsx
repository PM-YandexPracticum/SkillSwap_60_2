import { useId, useState } from 'react'
import type { Category, SubCategory } from '@/entities/categories/model/types'
import { SkillsDirectory } from '@/widgets/SkillsDirectory'
import styles from './SkillsFilterBlock.module.css'

export interface SkillsFilterBlockProps {
  categories: readonly Category[]
  subcategories: readonly SubCategory[]
  selectedIds: readonly string[]
  onToggle: (id: string) => void
  onToggleGroup?: (ids: readonly string[]) => void
}

type CategoryRowProps = Pick<SkillsFilterBlockProps, 'selectedIds' | 'onToggle' | 'onToggleGroup'> & {
  category: Category
  subcategories: readonly SubCategory[]
}

function CategoryRow({ category, subcategories, selectedIds, onToggle, onToggleGroup }: CategoryRowProps) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const ids = subcategories.length ? subcategories.map(({ id }) => id) : [category.id]
  const checked = ids.every((id) => selectedIds.includes(id))
  const partial = !checked && ids.some((id) => selectedIds.includes(id))

  const toggleCategory = () => {
  const changedIds = ids.filter((id) => selectedIds.includes(id) === checked)

  if (onToggleGroup) {
    onToggleGroup(changedIds)
  } else {
    changedIds.forEach(onToggle)
  }
}

  return (
    <div>
      <div className={styles.row}>
        <label className={styles.option}>
          <input
            ref={(input) => {
              if (input) input.indeterminate = partial
            }}
            className={styles.checkbox}
            type="checkbox"
            checked={checked}
            onChange={toggleCategory}
          />
          <span>{category.name}</span>
        </label>
        {subcategories.length > 0 && (
          <button
            type="button"
            className={styles.expand}
            aria-label={`Подкатегории: ${category.name}`}
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((previous) => !previous)}
          >
            <span className={styles.chevron} aria-hidden="true" />
          </button>
        )}
      </div>
      <div id={listId} hidden={!expanded}>
        <div className={styles.subcategories}>
          {subcategories.map(({ id, name }) => (
            <label key={id} className={styles.option}>
              <input
                className={styles.checkbox}
                type="checkbox"
                value={id}
                checked={selectedIds.includes(id)}
                onChange={() => onToggle(id)}
              />
              <span>{name}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

const VISIBLE_COUNT = 5

export function SkillsFilterBlock({
  categories,
  subcategories,
  selectedIds,
  onToggle,
  onToggleGroup
}: SkillsFilterBlockProps) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()

  return (
    <fieldset className={styles.group}>
      <legend className={styles.title}>Навыки</legend>
      <div id={listId}>
        <SkillsDirectory
          variant="filter"
          className={styles.list}
          categories={expanded ? categories : categories.slice(0, VISIBLE_COUNT)}
          subcategories={subcategories}
          renderCategory={(category, children) => (
            <CategoryRow
              category={category}
              subcategories={children}
              selectedIds={selectedIds}
              onToggle={onToggle}
              onToggleGroup={onToggleGroup}
            />
          )}
        />
      </div>
      {categories.length > VISIBLE_COUNT && (
        <button
          className={styles.toggle}
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((previous) => !previous)}
        >
          {expanded ? 'Свернуть' : 'Все категории'}
          <span className={styles.chevron} aria-hidden="true" />
        </button>
      )}
    </fieldset>
  )
}
