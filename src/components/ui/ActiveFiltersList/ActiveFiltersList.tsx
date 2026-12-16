import { FilterChip } from '@/components/ui/FilterChip'
import styles from './ActiveFiltersList.module.css'

export interface ActiveFilter {
  id: string
  label: string
}

export interface ActiveFiltersListProps {
  filters: readonly ActiveFilter[]
  onDelete: (id: ActiveFilter['id']) => void
}

export function ActiveFiltersList({ filters, onDelete }: ActiveFiltersListProps) {
  if (filters.length === 0) return null

  return (
    <ul className={styles.list} aria-label="Активные фильтры">
      {filters.map(({ id, label }) => (
        <li key={id} className={styles.item}>
          <FilterChip label={label} onDelete={() => onDelete(id)} />
        </li>
      ))}
    </ul>
  )
}
