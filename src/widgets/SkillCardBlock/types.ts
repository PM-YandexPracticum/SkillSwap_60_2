import type { RegisterSkillStepValue } from '@/widgets/RegisterSkillStep'

export type SkillCardImages = ReadonlyArray<File | string>

export interface SkillCardSkillData extends Omit<RegisterSkillStepValue, 'images'> {
  images?: SkillCardImages
  categoryLabel?: string
  subcategoryLabel?: string
}

export interface SkillCardBlockProps {
  skill: SkillCardSkillData
  onProposeExchange: () => void
  proposeLabel?: string
  disabled?: boolean
  likesCount?: number
  isLiked?: boolean
  onLike?: (nextIsActive: boolean) => void
  onShare?: () => void
  onMenu?: () => void
  titleAs?: 'h1' | 'h2'
  className?: string
}