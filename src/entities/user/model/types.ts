//export type { User, AuthUser } from '@/shared/types'
import type {User, AuthUser} from '@/shared/types'
export type Gender = 'male' | 'female' | 'other'

export interface IUser extends User {
  cityId: string
  birthDate: string
  gender: Gender
  aboutMe: string
  learningSubcategoryIds: string[]
}
