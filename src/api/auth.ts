import type { Skill, User } from '@/shared/types'
import { saveRegistration } from './registrationStorage'

export interface RegisterUserData {
  email: User['email']
  password: string
  profile: Pick<User, 'name' | 'cityId' | 'birthDate' | 'gender'> & {
    learningSubcategoryId: string
    avatarUrl?: User['avatarUrl']
  }
  skill: Pick<Skill, 'title' | 'subcategoryId' | 'description'> & {
    imageUrls?: Skill['imageUrls']
  }
}

export async function registerUserApi(
  data: RegisterUserData,
): Promise<{ user: User; skill: Skill }> {
  const createdAt = new Date().toISOString()
  const user: User = {
    id: crypto.randomUUID(),
    name: data.profile.name,
    email: data.email.trim().toLowerCase(),
    cityId: data.profile.cityId,
    birthDate: data.profile.birthDate,
    gender: data.profile.gender,
    avatarUrl: data.profile.avatarUrl ?? null,
    aboutMe: '',
    learningSubcategoryIds: [data.profile.learningSubcategoryId],
    createdAt,
  }
  const skill: Skill = {
    id: crypto.randomUUID(),
    authorId: user.id,
    title: data.skill.title,
    subcategoryId: data.skill.subcategoryId,
    description: data.skill.description,
    imageUrls: data.skill.imageUrls ?? [],
    createdAt,
  }

  saveRegistration({ user, skill, credentials: { userId: user.id, password: data.password } })

  return { user, skill }
}
