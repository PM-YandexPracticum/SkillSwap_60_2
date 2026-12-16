import { ImageGallery } from '@/components/ui/ImageGallery/ImageGallery'
import { FavoriteLike } from '@/components/ui/favorite-like'
import styles from './SkillDetails.module.css'

interface SkillDetailsProps {
  title: string
  category: string
  subcategory: string
  description: string
  images?: string[]
  likesCount?: number
  isLiked?: boolean
  onLike?: (nextIsActive: boolean) => void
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
}: SkillDetailsProps) => {
  const hasImages = images.length > 0

  return (
    <div className={styles.container}>
      {/* Левая часть: текст */}
      <div className={styles.info}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.category}>
          {category} / {subcategory}
        </p>
        <p className={styles.description}>{description}</p>
      </div>

      {/* Правая часть: галерея + иконки */}
      <div className={styles.galleryWrapper}>
        <div className={styles.actions}>
          {onLike && <FavoriteLike count={likesCount} isActive={isLiked} onClick={onLike} />}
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
