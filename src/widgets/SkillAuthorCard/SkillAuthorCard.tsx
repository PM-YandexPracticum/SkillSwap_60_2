import styles from './SkillAuthorCard.module.css'
import { UserCardUI } from '@/components/ui/UserCard/UserCard'
import { SkillAuthorCardProps } from './lib/types'
import { FavoriteLike } from '@/components/ui/favorite-like'
import { useFavorite } from '@/shared/hooks/useFavorite'

export const SkillAuthorCard = ({
  id,
  name,
  avatarUrl,
  location,
  about,
  teachSkills,
  learnSubcategories,
  maxLearnTags = 2,
  likeCount = 0,
  className,
}: SkillAuthorCardProps) => {
  const { isLiked, handleToggle } = useFavorite(id)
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
        <FavoriteLike
          count={likeCount}
          isActive={isLiked}
          onClick={handleToggle}
        />
      </div>

      {about && <p className={styles.about}>{about}</p>}

      {teachSkills.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Может научить</h3>
          <ul className={styles.tags}>
            {teachSkills.map((tag) => (
              <li key={tag.id} className={styles.tagTeach} data-category={tag.categoryId}>
                {tag.name}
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
              <li key={tag.id} className={styles.tagLearn} data-category={tag.categoryId}>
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
