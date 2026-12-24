import { Button } from '@/components/ui/Button'
import { UserCardUI } from '@/components/ui/UserCard/UserCard'
import type { SkillTagItem } from '@/entities/categories/model/types'
import type { UserCardFullProps } from './types'
import { useFavorite } from '@/shared/hooks/useFavorite'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { sendSwapRequest } from '@/store/slices/requestsSlice/requestsThunks'
import { selectRequestStatusBySkill } from '@/store/slices/requestsSlice'
import { ExchangeSuccessModal } from '@/components/ExchangeSuccessModal'
import { Toast } from '@/components/ui/Toast'
import styles from './UserCardFull.module.css'

const MAX_VISIBLE_TAGS = 2

const CATEGORY_CLASS_MAP: Record<string, string> = {
  business: styles.categoryBusiness,
  art: styles.categoryArt,
  languages: styles.categoryLanguages,
  education: styles.categoryEducation,
  home: styles.categoryHome,
  health: styles.categoryHealth,
}

interface SkillTagsListProps {
  items: readonly SkillTagItem[]
}

function SkillTagsList({ items }: SkillTagsListProps) {
  const visibleItems = items.slice(0, MAX_VISIBLE_TAGS)
  const hiddenCount = Math.max(0, items.length - MAX_VISIBLE_TAGS)

  return (
    <ul className={styles.tagsList}>
      {visibleItems.map((item) => {
        const categoryClass = CATEGORY_CLASS_MAP[item.categoryId] ?? styles.categoryDefault

        return (
          <li
            key={item.id}
            className={[styles.tag, categoryClass].filter(Boolean).join(' ')}
            title={item.name}
          >
            {item.name}
          </li>
        )
      })}
      {hiddenCount > 0 && (
        <li
          className={[styles.tag, styles.counterTag].join(' ')}
          aria-label={`Ещё ${hiddenCount}`}
        >
          +{hiddenCount}
        </li>
      )}
    </ul>
  )
}

export function UserCardFull({
  id,
  name,
  avatarUrl,
  location,
  teachSkills,
  learnSubcategories,
  onLikeChange,
  onDetailsClick,
  className,
}: UserCardFullProps) {
  const { isLiked, likeCount, handleToggle } = useFavorite(id)
  const dispatch = useAppDispatch()
  const currentUserId = useAppSelector((state) => state.auth.session?.id)
  const requestStatus = useAppSelector((state) =>
    selectRequestStatusBySkill(state, id),
  )
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)
  const [isToastVisible, setIsToastVisible] = useState(false)
  const handleLikeChange = (nextIsLiked: boolean) => {
    onLikeChange?.(nextIsLiked)
    handleToggle()
  }

  const handleExchange = () => {
    if (!currentUserId || requestStatus) return
    void dispatch(
      sendSwapRequest({
        fromUserId: currentUserId,
        toUserId: id,
        skillId: id,
      }),
    )
    setIsSuccessOpen(true)
    setIsToastVisible(true)
  }

  return (
    <article className={[styles.card, className].filter(Boolean).join(' ')}>
      <UserCardUI
        id={id}
        name={name}
        avatarUrl={avatarUrl}
        location={location}
        variant="catalog"
        likeCount={likeCount}
        isLiked={isLiked}
        onLikeChange={handleLikeChange}
        className={styles.header}
      />

      <div className={styles.skillsSections}>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Может научить:</h3>
          <SkillTagsList items={teachSkills} />
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Хочет научиться:</h3>
          <SkillTagsList items={learnSubcategories} />
        </section>
      </div>

      <Button
        variant="primary"
        className={styles.detailsButton}
        onClick={() => onDetailsClick?.(id)}
      >
        Подробнее
      </Button>
      {currentUserId && (
        <Button
          variant="outline"
          className={styles.detailsButton}
          disabled={Boolean(requestStatus)}
          onClick={handleExchange}
        >
          {requestStatus ? 'Обмен предложен' : 'Предложить обмен'}
        </Button>
      )}
      {isSuccessOpen && (
        <ExchangeSuccessModal onClose={() => setIsSuccessOpen(false)} />
      )}
      {isToastVisible && (
        <Toast
          title={`Вы предложили обмен ${name}`}
          userId={id}
          onNavigate={() => undefined}
          onClose={() => setIsToastVisible(false)}
        />
      )}
    </article>
  )
}
