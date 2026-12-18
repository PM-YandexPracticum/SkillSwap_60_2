import { useRef } from 'react'
import { Section } from '../../components/ui/Section'
import { UserCardFull } from '../../components/UserCardFull'
import { IconButton } from '../../components/ui/iconbutton'
import arrowLeeftUrl from '../../shared/assets/icons/ArrowLeft.svg'
import type { SkillsSliderProps } from './types'
import styles from './SkillsSlider.module.css'

const DEFAULT_SCROLL_STEP = 348

export function SkillsSlider({
  cards,
  title = 'Похожие предложения',
  emptyMessage = 'Похожих предложений пока нет',
  scrollStep = DEFAULT_SCROLL_STEP,
  className,
}: SkillsSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)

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
            <div
              ref={trackRef}
              className={styles.track}
              aria-label="Слайдер похожих карточек"
            >
              {cards.map((card) => (
                <div key={card.id} className={styles.slide}>
                  <UserCardFull {...card} />
                </div>
              ))}
            </div>

            <IconButton
              icon={<img src={arrowLeeftUrl} alt="" aria-hidden="true" />}
              ariaLabel="Прокрутить вправо"
              variant="soft"
              size="medium"
              className={styles.nextButton}
              onClick={handleScrollRight}
            />
          </div>
        )}
      </div>
    </Section>
  )
}