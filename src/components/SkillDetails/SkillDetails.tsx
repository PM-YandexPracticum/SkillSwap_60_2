import type { ReactNode } from 'react'
import { ImageGallery } from '@/widgets/ImageGallery/ImageGallery'
import { FavoriteLike } from '@/components/ui/favorite-like'
import { IconButton } from '@/components/ui/iconbutton/IconButton'
import shareIcon from '@/shared/assets/icons/share.svg'
import menuIcon from '@/shared/assets/icons/menu.svg'
import styles from './SkillDetails.module.css'

export interface SkillDetailsProps {
  title: string
  category: string
  subcategory: string
  description: string
  images?: string[]
  likesCount?: number
  isLiked?: boolean
  onLike?: (nextIsActive: boolean) => void
  onShare?: () => void
  onMenu?: () => void
  as?: 'h1' | 'h2'
  actionButton?: ReactNode
}

export const SkillDetails = ({
  title,
  category,
  subcategory,
  description,
  images = [],
  likesCount = 0,
  isLiked = false,
  onLike,
  onShare,
  onMenu,
  as: TitleTag = 'h2',
  actionButton,
}: SkillDetailsProps) => {
  const hasImages = images.length > 0

  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <TitleTag className={styles.title}>{title}</TitleTag>
        <p className={styles.category}>
          {category} / {subcategory}
        </p>
        <p className={styles.description}>{description}</p>
        {actionButton && <div className={styles.actionButton}>{actionButton}</div>}
      </div>

      <div className={styles.galleryWrapper}>
        <div className={styles.actions}>
          {onLike && <FavoriteLike count={likesCount} isActive={isLiked} onClick={onLike} />}
          {onShare && (
            <IconButton
              icon={<img src={shareIcon} alt="" />}
              ariaLabel="Поделиться"
              onClick={onShare}
            />
          )}
          {onMenu && (
            <IconButton
              icon={<img src={menuIcon} alt="" />}
              ariaLabel="Дополнительные действия"
              onClick={onMenu}
            />
          )}
        </div>

        {hasImages ? (
          <ImageGallery images={images} />
        ) : (
          <div className={styles.placeholder}>
            <p>Добавьте изображения навыка</p>
          </div>
        )}
      </div>
    </div>
  )
}
