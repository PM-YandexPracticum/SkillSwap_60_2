export type CategoryId =
  | 'business'
  | 'art'
  | 'languages'
  | 'education'
  | 'home'
  | 'health'
  | (string & {})

export interface SkillTagItem {
  id: string
  name: string
  categoryId: CategoryId
}

export interface UserCardFullProps {
  id: string
  name: string
  avatarUrl: string | null
  location?: string
  teachSkills: readonly SkillTagItem[]
  learnSubcategories: readonly SkillTagItem[]
  likeCount?: number
  isLiked?: boolean
  onLikeChange?: (nextIsLiked: boolean) => void
  onDetailsClick?: (userId: string) => void
  className?: string
}