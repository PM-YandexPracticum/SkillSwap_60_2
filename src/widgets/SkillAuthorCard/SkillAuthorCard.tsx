import styles from './SkillAuthorCard.module.css'
import { UserCardUI } from '@/components/ui/UserCard/UserCard'
import { SkillAuthorCardProps } from './lib/types'

const MAX_TAG_LENGTH = 22

const truncate = (text: string, max = MAX_TAG_LENGTH) =>
  text.length > max ? `${text.slice(0, max).trimEnd()}…` : text

export const SkillAuthorCard = ({
  id,
  name,
  avatarUrl,
  location,
  about,
  teachSkills,
  learnSubcategories,
  maxLearnTags = 2,
  className,
}: SkillAuthorCardProps) => {
  const visibleLearnTags = learnSubcategories.slice(0, maxLearnTags)
  const hiddenLearnCount = learnSubcategories.length - visibleLearnTags.length

  return (
    <div className={[styles.card, className].filter(Boolean).join(' ')}>
      <div className={styles.header}>
        <UserCardUI
          id={id}
          name={name}
          avatarUrl={avatarUrl}
          location={location}
          variant="profile"
          className={styles.user}
        />
      </div>

      {about && <p className={styles.about}>{about}</p>}

      {teachSkills.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Может научить</h3>
          <ul className={styles.tags}>
            {teachSkills.map((tag) => (
              <li
                key={tag.id}
                className={styles.tagTeach}
                data-category={tag.categoryId}
                title={tag.name}
              >
                {truncate(tag.name)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {learnSubcategories.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Хочет научиться</h3>
          <ul className={styles.tags}>
            {visibleLearnTags.map((tag) => (
              <li
                key={tag.id}
                className={styles.tagLearn}
                data-category={tag.categoryId}
                title={tag.name}
              >
                {tag.name}
              </li>
            ))}
            {hiddenLearnCount > 0 && (
              <li className={styles.tagMore} aria-label={`Ещё ${hiddenLearnCount}`}>
                +{hiddenLearnCount}
              </li>
            )}
          </ul>
        </section>
      )}
    </div>
  )
}
