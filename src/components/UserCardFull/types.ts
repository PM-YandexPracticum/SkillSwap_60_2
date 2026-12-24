import { SkillTagItem } from '@/entities/categories/model/types'

export interface UserCardFullProps {
  id: string
  name: string
  avatarUrl: string | null
  location?: string
  gender?: 'male' | 'female' | 'other'
  teachSkills: readonly SkillTagItem[]
  learnSubcategories: readonly SkillTagItem[]
  isLiked?: boolean
  onLikeChange?: (nextIsLiked: boolean) => void
  onDetailsClick?: (skillId: string) => void
  exchangeProposed?: boolean
  className?: string
}
