import { fetchUsers } from '@/entities/user'
import type { Skill, User } from '@/shared/types'
import { fetchCredentials } from './credentials'
import { prepareImageUrl } from './images'
import { readRegistrations, saveRegistration } from './registrationStorage'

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

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export async function isEmailTaken(email: string): Promise<boolean> {
  const normalized = normalizeEmail(email)

  const users = await fetchUsers()
  if (users.some((user) => normalizeEmail(user.email) === normalized)) {
    return true
  }

  const registered = readRegistrations()
  if (registered.some((item) => normalizeEmail(item.user.email) === normalized)) {
    return true
  }

  return false
}

export async function loginUserApi(email: string, password: string): Promise<User> {
  const normalized = normalizeEmail(email)

  const users = await fetchUsers()
  const user = users.find((item) => normalizeEmail(item.email) === normalized)

  if (!user) {
    throw new Error('Неверный email или пароль')
  }

  const credentials = await fetchCredentials()
  const record = credentials.find((item) => item.userId === user.id)

  if (!record || record.password !== password) {
    throw new Error('Неверный email или пароль')
  }

  return user
}

export async function registerUserApi(
  data: RegisterUserData,
): Promise<{ user: User; skill: Skill }> {
  if (await isEmailTaken(data.email)) {
    throw new Error('Email уже используется')
  }

  const [avatarUrl, imageUrls] = await Promise.all([
    data.profile.avatarUrl == null ? null : prepareImageUrl(data.profile.avatarUrl),
    Promise.all((data.skill.imageUrls ?? []).map(prepareImageUrl)),
  ])

  const createdAt = new Date().toISOString()
  const user: User = {
    id: crypto.randomUUID(),
    name: data.profile.name,
    email: normalizeEmail(data.email),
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
