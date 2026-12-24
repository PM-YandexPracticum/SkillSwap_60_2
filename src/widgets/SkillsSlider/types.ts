import type { UserCardFullProps } from '../../components/UserCardFull'

export interface SkillsSliderProps {
  cards: readonly UserCardFullProps[]
  onDetailsClick?: (skillId: string) => void
  title?: string
  emptyMessage?: string
  scrollStep?: number
  className?: string
}
