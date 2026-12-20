import type { Skill, User } from '@/shared/types'
import { prepareImageUrl } from './images'
import { saveRegistration } from './registrationStorage'

export interface RegisterUserData {
  email: User['email']
  password: string
  profile: Pick<User, 'name' | 'cityId' | 'birthDate' | 'gender'> & {
    learningSubcategoryId: string
    avatarUrl?: User['avatarUrl'] | File
  }
  skill: Pick<Skill, 'title' | 'subcategoryId' | 'description'> & {
    imageUrls?: (string | File)[]
  }
}

export async function registerUserApi(
  data: RegisterUserData,
): Promise<{ user: User; skill: Skill }> {
  const [avatarUrl, imageUrls] = await Promise.all([
    data.profile.avatarUrl == null ? null : prepareImageUrl(data.profile.avatarUrl),
    Promise.all((data.skill.imageUrls ?? []).map(prepareImageUrl)),
  ])

  const createdAt = new Date().toISOString()
  const user: User = {
    id: crypto.randomUUID(),
    name: data.profile.name,
    email: data.email.trim().toLowerCase(),
    cityId: data.profile.cityId,
    birthDate: data.profile.birthDate,
    gender: data.profile.gender,
    avatarUrl,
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
    imageUrls,
    createdAt,
  }

  saveRegistration({ user, skill, credentials: { userId: user.id, password: data.password } })

  return { user, skill }
}
