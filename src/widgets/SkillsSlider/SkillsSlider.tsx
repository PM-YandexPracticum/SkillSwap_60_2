import { useCallback, useEffect, useRef, useState } from 'react'
import { Section } from '../../components/ui/Section'
import { UserCardFull } from '../../components/UserCardFull'
import { IconButton } from '../../components/ui/iconbutton'
import arrowLeftUrl from '../../shared/assets/icons/ArrowRight.svg'
import arrowRightUrl from '../../shared/assets/icons/ArrowRight.svg'
import type { SkillsSliderProps } from './types'
import styles from './SkillsSlider.module.css'

const DEFAULT_SCROLL_STEP = 348
const EDGE_THRESHOLD = 2

export function SkillsSlider({
  cards,
  onDetailsClick,
  title = 'Похожие предложения',
  emptyMessage = 'Похожих предложений пока нет',
  scrollStep = DEFAULT_SCROLL_STEP,
  className,
}: SkillsSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollState = useCallback(() => {
    const track = trackRef.current
    if (!track) {
      setCanScrollLeft(false)
      setCanScrollRight(false)
      return
    }

    const { scrollLeft, scrollWidth, clientWidth } = track
    setCanScrollLeft(scrollLeft > EDGE_THRESHOLD)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - EDGE_THRESHOLD)
  }, [])

  useEffect(() => {
    updateScrollState()

    const track = trackRef.current
    if (!track) return

    const resizeObserver = new ResizeObserver(updateScrollState)
    resizeObserver.observe(track)
    window.addEventListener('resize', updateScrollState)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateScrollState)
    }
  }, [cards.length, updateScrollState])

  const handleScrollLeft = () => {
    trackRef.current?.scrollBy({
      left: -scrollStep,
      behavior: 'smooth',
    })
  }

  const handleScrollRight = () => {
    trackRef.current?.scrollBy({
      left: scrollStep,
      behavior: 'smooth',
    })
  }

  return (
    <Section title={title}>
      <div className={className}>
        {cards.length === 0 ? (
          <div className={styles.emptyState} role="status">
            <p className={styles.emptyText}>{emptyMessage}</p>
          </div>
        ) : (
          <div className={styles.wrapper}>
            <IconButton
              icon={<img src={arrowRightUrl} alt="" aria-hidden="true" />}
              ariaLabel="Прокрутить влево"
              variant="soft"
              size="medium"
              className={styles.prevButton}
              disabled={!canScrollLeft}
              onClick={handleScrollLeft}
            />
            <div
              ref={trackRef}
              className={styles.track}
              aria-label="Слайдер похожих карточек"
              onScroll={updateScrollState}
            >
              {cards.map((card) => (
                <div key={card.id} className={styles.slide}>
                  <UserCardFull
                    {...card}
                    onDetailsClick={onDetailsClick ?? card.onDetailsClick}
                  />
                </div>
              ))}
            </div>

            <IconButton
              icon={<img src={arrowLeftUrl} alt="" aria-hidden="true" />}
              ariaLabel="Прокрутить вправо"
              variant="soft"
              size="medium"
              className={styles.nextButton}
              disabled={!canScrollRight}
              onClick={handleScrollRight}
            />
          </div>
        )}
      </div>
    </Section>
  )
}
