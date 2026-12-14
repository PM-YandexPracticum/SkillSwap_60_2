import crossIcon from '@/shared/assets/icons/cross.svg'
import styles from './FilterChip.module.css'

export interface FilterChipProps {
  label: string
  onDelete: () => void
}

export function FilterChip({ label, onDelete }: FilterChipProps) {
  return (
    <span className={styles.chip}>
      <span className={styles.label}>{label}</span>
      <button
        type="button"
        className={styles.remove}
        aria-label={`Удалить фильтр: ${label}`}
        onClick={onDelete}
      >
        <img src={crossIcon} alt="" aria-hidden="true" />
      </button>
    </span>
  )
}
