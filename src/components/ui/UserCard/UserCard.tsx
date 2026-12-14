import { useEffect, useState } from 'react'
import styles from './UserCard.module.css'
import { FavoriteLike } from '../favorite-like'
import defaultAvatar from '../../../shared/assets/images/default-avatar.svg'

export type UserCardVariant = 'header' | 'catalog' | 'profile'

export interface UserCardUIProps {
  id: string
  name: string
  avatarUrl: string | null
  location?: string
  variant?: UserCardVariant
  likeCount?: number
  isLiked?: boolean
  onLikeChange?: (next: boolean) => void
  className?: string
}

export const UserCardUI = ({
  id,
  name,
  avatarUrl,
  location,
  variant = 'catalog',
  likeCount = 0,
  isLiked = false,
  onLikeChange,
  className,
}: UserCardUIProps) => {
  const [imgError, setImgError] = useState(false)

  const [liked, setLiked] = useState(isLiked)
  const [count, setCount] = useState(likeCount)

  useEffect(() => {
    setImgError(false)
  }, [avatarUrl])

  useEffect(() => {
    setLiked(isLiked)
  }, [isLiked])

  useEffect(() => {
    setCount(likeCount)
  }, [likeCount])

  const src = !avatarUrl || imgError ? defaultAvatar : avatarUrl
  const showLocation = Boolean(location) && variant !== 'header'
  const showFavorite = variant === 'catalog'

  const handleLike = (next: boolean) => {
    setLiked(next)
    setCount((c) => c + (next ? 1 : -1))
    onLikeChange?.(next)
  }

  return (
    <div
      className={[styles.card, styles[variant], className].filter(Boolean).join(' ')}
      data-user-id={id}
    >
      <div className={styles.avatarWrapper}>
        <img
          src={src}
          alt={name}
          className={styles.avatar}
          onError={() => setImgError(true)}
          loading="lazy"
        />
      </div>

      <div className={styles.info}>
        <span className={styles.name} title={name}>
          {name}
        </span>
        {showLocation && <span className={styles.location}>{location}</span>}
      </div>

      {showFavorite && (
        <div className={styles.favoriteSlot} onClick={(e) => e.stopPropagation()}>
          <FavoriteLike count={count} isActive={liked} onClick={handleLike} />
        </div>
      )}
    </div>
  )
}
