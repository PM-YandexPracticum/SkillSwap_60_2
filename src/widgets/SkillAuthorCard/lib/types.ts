import type { ReactNode } from 'react'

export interface SkillTagItem {
  label: string
  categoryId?: string
}

export type SkillTag = string | SkillTagItem

export interface SkillAuthorCardProps {
  userCard: ReactNode
  about?: string
  canTeach: SkillTag[]
  wantsToLearn: SkillTag[]
  maxLearnTags?: number
  className?: string
}

export interface SkillAuthorCardData {
  canTeach: SkillTagItem[]
  wantsToLearn: SkillTagItem[]
}
