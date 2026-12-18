import type { UserCardFullProps } from '../../components/UserCardFull'

export interface SkillsSliderProps {
  cards: readonly UserCardFullProps[]
  title?: string
  emptyMessage?: string
  scrollStep?: number
  className?: string
}