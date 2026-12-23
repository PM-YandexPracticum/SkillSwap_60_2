import type { SkillTagItem } from '@/entities/categories/model/types'

export interface SkillAuthorCardProps {
  id: string
  name: string
  avatarUrl: string | null
  location?: string
  about?: string
  teachSkills: readonly SkillTagItem[]
  learnSubcategories: readonly SkillTagItem[]
  maxLearnTags?: number
  likeCount?: number
  className?: string
}
