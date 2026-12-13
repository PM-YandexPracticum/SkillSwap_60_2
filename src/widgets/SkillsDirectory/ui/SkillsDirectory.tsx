import { Fragment, type ReactNode } from 'react'
import type { Category, SubCategory } from '@/entities/categories/model/types'
import { categories } from '@/entities/categories/model/categories'
import { getSubcategoriesByCategoryId } from '@/entities/categories/lib/categoryUtils'
import { getCategoryIconById } from '../model/CategoryIcons'
import styles from './SkillsDirectory.module.css'

interface DirectoryDisplayProps {
  variant?: 'page' | 'dropdown'
  className?: string
}

interface DirectoryFilterProps {
  variant: 'filter'
  className?: string
  categories: readonly Category[]
  subcategories: readonly SubCategory[]
  renderCategory: (category: Category, subcategories: readonly SubCategory[]) => ReactNode
}

export type SkillsDirectoryProps = DirectoryDisplayProps | DirectoryFilterProps

export function SkillsDirectory(props: SkillsDirectoryProps) {
  if (props.variant === 'filter') {
    return (
      <div className={props.className}>
        {props.categories.map((category) => (
          <Fragment key={category.id}>
            {props.renderCategory(
              category,
              props.subcategories.filter((item) => item.categoryId === category.id),
            )}
          </Fragment>
        ))}
      </div>
    )
  }

  const { variant = 'page', className } = props
  const rootClasses = [
    styles.directory,
    variant === 'dropdown' ? styles.directoryDropdown : styles.directoryPage,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      className={rootClasses}
      aria-label="Каталог категорий и подкатегорий навыков"
    >
      <div className={styles.grid}>
        {categories.map((category) => {
          const categorySubcategories = getSubcategoriesByCategoryId(category.id)
          const { icon, badgeClass } = getCategoryIconById(category.id, styles)
          const badgeClasses = [styles.iconBadge, badgeClass]
            .filter(Boolean)
            .join(' ')

          return (
            <div key={category.id} className={styles.categoryGroup}>
              <span className={badgeClasses}>{icon}</span>

              <div className={styles.categoryContent}>
                <h2 className={styles.categoryTitle}>{category.name}</h2>

                <ul className={styles.subcategoryList}>
                  {categorySubcategories.map((subcategory) => (
                    <li key={subcategory.id} className={styles.subcategoryItem}>
                      <span className={styles.subcategoryText}>
                        {subcategory.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
