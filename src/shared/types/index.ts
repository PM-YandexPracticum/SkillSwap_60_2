// ─── Skill ───────────────────────────────────────────────
export type SkillType = 'teach' | 'learn'

export interface Skill {
  id: string
  authorId: string
  title: string
  subcategoryId: string
  description: string
  imageUrls: string[]
  createdAt: string
}

// ─── User ────────────────────────────────────────────────
export interface User {
  id: string
  name: string
  email: string
  cityId: string
  birthDate: string
  gender: 'male' | 'female' | 'other'
  avatarUrl: string | null
  aboutMe: string
  learningSubcategoryIds: string[]
  createdAt: string
}

// ─── Request ─────────────────────────────────────────────
export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'inProgress' | 'done'

export interface SwapRequest {
  id: string
  skillId: string
  fromUserId: string
  toUserId: string
  status: RequestStatus
  createdAt: string
  updatedAt: string
}

// ─── Auth ────────────────────────────────────────────────
export interface Credentials {
  userId: User['id']
  password: string
}

export interface AuthUser {
  id: string
  name: string
  email: string
  token: string
}
