export interface Category {
  id: string
  name: string
}

export interface SubCategory {
  id: string
  name: string
  categoryId: string
}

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
