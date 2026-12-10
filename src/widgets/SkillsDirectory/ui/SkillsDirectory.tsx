import { categories } from '@/entities/categories/model/categories'
import { getSubcategoriesByCategoryId } from '@/entities/categories/lib/categoryUtils'
import { getCategoryIconById } from '../model/CategoryIcons'
import styles from './SkillsDirectory.module.css'

export interface SkillsDirectoryProps {
  variant?: 'page' | 'dropdown'
  className?: string
}

export function SkillsDirectory({
  variant = 'page',
  className,
}: SkillsDirectoryProps) {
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