import { useId } from 'react'
import type { ReactNode } from 'react'
import { Button } from '../Button'
import styles from './Section.module.css'
import chevronRight from '@/shared/assets/icons/chevron-right.svg'

export interface SectionAction {
  label: string
  onClick: () => void
  expanded?: boolean
}

export interface SectionSortOption {
  value: string
  label: string
}

export interface SectionSort {
  label: string
  value: string
  options: readonly SectionSortOption[]
  onChange: (value: string) => void
}

export interface SectionProps {
  title: string
  count?: number
  action?: SectionAction
  sort?: SectionSort
  children: ReactNode
}

export function Section({ title, count, action, sort, children }: SectionProps) {
  const titleId = useId()
  const sortId = useId()

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <header className={styles.header}>
        <h2 className={styles.title} id={titleId}>
          {title}
          {count !== undefined && <span className={styles.count}>{count}</span>}
        </h2>

        {sort ? (
          <div className={styles.sort}>
            <label className={styles.sortLabel} htmlFor={sortId}>
              {sort.label}
            </label>
            <select
              className={styles.select}
              id={sortId}
              value={sort.value}
              onChange={(event) => sort.onChange(event.target.value)}
            >
              {sort.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          action && (
            <Button className={styles.action} variant="outline" onClick={action.onClick}>
              {action.label}
              <img
                src={chevronRight}
                alt=""
                className={[styles.chevron, action.expanded && styles.chevronOpen]
                  .filter(Boolean)
                  .join(' ')}
              />
            </Button>
          )
        )}
      </header>

      <div className={styles.content}>{children}</div>
    </section>
  )
}
