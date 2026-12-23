import { SkillTagItem } from '@/entities/categories/model/types'

export interface UserCardFullProps {
  id: string
  name: string
  avatarUrl: string | null
  location?: string
  teachSkills: readonly SkillTagItem[]
  learnSubcategories: readonly SkillTagItem[]
  isLiked?: boolean
  onLikeChange?: (nextIsLiked: boolean) => void
  onDetailsClick?: (skillId: string) => void
  className?: string
}
