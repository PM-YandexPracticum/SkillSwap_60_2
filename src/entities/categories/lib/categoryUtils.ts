import { subcategories } from '../model/subcategories'
import { categories } from '../model/categories'
import type { Category, SubCategory, SkillTagItem } from '../model/types'

export function getSubcategoriesByCategoryId(categoryId: string | null): readonly SubCategory[] {
  return categoryId === null
    ? subcategories
    : subcategories.filter((item) => item.categoryId === categoryId)
}

export function getCategoryBySubcategoryId(subcategoryId: string): Category | undefined {
  const subcategory = subcategories.find((item) => item.id === subcategoryId)

  if (!subcategory) {
    return undefined
  }

  return categories.find((category) => category.id === subcategory.categoryId)
}

export function getSubcategoryById(id: string): SubCategory | undefined {
  return subcategories.find((item) => item.id === id)
}

export function getSkillTagItemBySubcategoryId(subcategoryId: string): SkillTagItem | null {
  const sub = getSubcategoryById(subcategoryId)
  if (!sub) return null
  return {
    id: sub.id,
    name: sub.name,
    categoryId: sub.categoryId,
  }
}

export function getSkillTagItemsBySubcategoriesId(
  subcategoryIds: readonly string[],
): SkillTagItem[] {
  return subcategoryIds
    .map(getSkillTagItemBySubcategoryId)
    .filter((item): item is SkillTagItem => item !== null)
}

export function getTeachSkills(
  skills: readonly { id: string; authorId: string; title: string; subcategoryId: string }[],
  authorId: string,
): SkillTagItem[] {
  return skills
    .filter((skill) => skill.authorId === authorId)
    .map((skill) => {
      const sub = getSubcategoryById(skill.subcategoryId)
      if (!sub) return null
      return {
        id: skill.id,
        name: skill.title,
        categoryId: sub.categoryId,
      }
    })
    .filter((item): item is SkillTagItem => item !== null)
}
