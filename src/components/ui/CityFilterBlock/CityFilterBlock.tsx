import { useId, useState } from 'react'
import type { City } from '@/entities/city'
import styles from './CityFilterBlock.module.css'

export interface CityFilterBlockProps {
  cities: readonly City[]
  selectedIds: readonly string[]
  onToggle: (id: City['id']) => void
}

const VISIBLE_COUNT = 5

export function CityFilterBlock({ cities, selectedIds, onToggle }: CityFilterBlockProps) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const visibleCities = expanded ? cities : cities.slice(0, VISIBLE_COUNT)

  return (
    <fieldset className={styles.group}>
      <legend className={styles.title}>Город</legend>
      <div id={listId} className={styles.list}>
        {visibleCities.map((city) => (
          <label key={city.id} className={styles.option}>
            <input
              className={styles.checkbox}
              type="checkbox"
              value={city.id}
              checked={selectedIds.includes(city.id)}
              onChange={() => onToggle(city.id)}
            />
            <span>{city.name}</span>
          </label>
        ))}
      </div>
      {cities.length > VISIBLE_COUNT && (
        <button
          className={styles.toggle}
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((previous) => !previous)}
        >
          {expanded ? 'Свернуть' : 'Все города'}
          <span className={styles.chevron} aria-hidden="true" />
        </button>
      )}
    </fieldset>
  )
}
