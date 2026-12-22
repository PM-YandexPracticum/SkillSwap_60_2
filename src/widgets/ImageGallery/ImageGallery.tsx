import { IconButton } from '@/components/ui/iconbutton'
import ArrowLeft from '../../shared/assets/icons/ArrowLeft.svg'
import ArrowRight from '../../shared/assets/icons/ArrowRight.svg'
import { useState } from 'react'
import styles from './ImageGallery.module.css'

export interface ImageGalleryProps {
  images: string[]
  onImageChange?: (index: number) => void
}

export const ImageGallery = ({ images, onImageChange }: ImageGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const isSingleImage = images.length === 1

  const handleImageChange = (index: number) => {
    setCurrentIndex(index)
    if (onImageChange) {
      onImageChange(index)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      handleImageChange(currentIndex - 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < images.length - 1) {
      handleImageChange(currentIndex + 1)
    }
  }

  // какие миниатюры показывать
  const getVisibleThumbnails = () => {
    const thumbnails = []
    for (let i = 0; i < images.length; i++) {
      if (i === currentIndex) continue
      thumbnails.push({ url: images[i], index: i })
      if (thumbnails.length === 3) break
    }
    return thumbnails
  }

  const visibleThumbnails = getVisibleThumbnails()
  const lastVisibleIndex =
    visibleThumbnails.length > 0 ? visibleThumbnails[visibleThumbnails.length - 1].index : -1

  const hiddenCount = images.length - 1 - visibleThumbnails.length
  const hasMoreImages = hiddenCount > 0

  return (
    <div className={styles.gallery}>
      {/* основное фото */}
      <div className={styles.mainImage}>
        <img
          src={images[currentIndex]}
          alt={`Фото ${currentIndex + 1} из ${images.length}`}
          className={styles.mainImageImg}
        />

        {/* стрелки навигации*/}
        {!isSingleImage && (
          <>
            <IconButton
              icon={<img src={ArrowRight} alt="" />}
              ariaLabel="Cледующее изображение"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              variant="soft"
              size="medium"
              className={styles.arrow}
            />
            <IconButton
              icon={<img src={ArrowLeft} alt="" />}
              ariaLabel="Предыдущее изображение"
              onClick={handleNext}
              disabled={currentIndex === images.length - 1}
              variant="soft"
              size="medium"
              className={styles.arrow}
            />
          </>
        )}
      </div>

      {/* миниатюры */}
      {!isSingleImage && (
        <div className={styles.thumbnails}>
          {visibleThumbnails.map(({ url, index }) => (
            <button
              key={index}
              type="button"
              onClick={() => handleImageChange(index)}
              className={styles.thumbnail}
              aria-label={`Перейти к фото ${index + 1}`}
            >
              <img src={url} alt="" className={styles.thumbnailImg} />

              {/* счётчик на последней видимой миниатюре */}
              {hasMoreImages && index === lastVisibleIndex && (
                <span className={styles.counter} aria-hidden="true">
                  +{hiddenCount}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
