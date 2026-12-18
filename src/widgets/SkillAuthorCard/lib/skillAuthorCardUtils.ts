import type { User } from '@/shared/types'
import type { Skill } from '@/entities/skill/model/types'
import { getSubcategoriesByCategoryId } from '@/entities/categories/lib/categoryUtils'

import type {
  SkillTagItem,
  SkillTag,
  SkillAuthorCardData,
} from '@/widgets/SkillAuthorCard/lib/types'

export const normalizeTag = (tag: SkillTag): SkillTagItem =>
  typeof tag === 'string' ? { label: tag } : tag

export const toSkillAuthorCardProps = (user: User, skills: Skill[]): SkillAuthorCardData => {
  const allSubcategories = getSubcategoriesByCategoryId(null)

  const canTeach = skills
    .filter((skill) => skill.authorId === user.id)
    .map((skill): SkillTagItem | null => {
      const sub = allSubcategories.find((item) => item.id === skill.subcategoryId)
      if (!sub) return null
      return { label: sub.name, categoryId: sub.categoryId }
    })
    .filter((item): item is SkillTagItem => item !== null)

  // «Хочет научиться» — название подкатегории по user.learningSubcategoryIds
  const wantsToLearn = user.learningSubcategoryIds
    .map((id): SkillTagItem | null => {
      const sub = allSubcategories.find((item) => item.id === id)
      if (!sub) return null
      return { label: sub.name, categoryId: sub.categoryId }
    })
    .filter((item): item is SkillTagItem => item !== null)

  return { canTeach, wantsToLearn }
}
