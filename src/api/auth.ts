import { fetchUsers } from '@/entities/user'
import type { Skill, User } from '@/shared/types'
import { fetchCredentials, saveCredentialUpdate } from './credentials'
import { prepareImageUrl } from './images'
import { readRegistrations, saveRegistration } from './registrationStorage'
import { saveUserUpdate } from './users'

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

export interface UpdateUserData {
  id: User['id']
  email: User['email']
  name: User['name']
  birthDate: User['birthDate']
  gender: User['gender']
  cityId: User['cityId']
  aboutMe: User['aboutMe']
  avatarUrl?: User['avatarUrl'] | File
  newPassword?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8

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

export async function updateUserApi(data: UpdateUserData): Promise<User> {
  const normalizedEmail = normalizeEmail(data.email)

  if (!EMAIL_RE.test(normalizedEmail)) {
    throw new Error('Некорректный email')
  }

  const users = await fetchUsers()

  const takenByOther = users.some(
    (user) => user.id !== data.id && normalizeEmail(user.email) === normalizedEmail,
  )
  if (takenByOther) {
    throw new Error('Email уже используется')
  }

  if (data.newPassword !== undefined && data.newPassword.length < MIN_PASSWORD_LENGTH) {
    throw new Error('Пароль должен содержать не менее 8 знаков')
  }

  const existing = users.find((user) => user.id === data.id)
  if (!existing) {
    throw new Error('Пользователь не найден')
  }

  const avatarUrl =
    data.avatarUrl == null ? null : await prepareImageUrl(data.avatarUrl)

  const updated: User = {
    ...existing,
    name: data.name,
    email: normalizedEmail,
    birthDate: data.birthDate,
    gender: data.gender,
    cityId: data.cityId,
    aboutMe: data.aboutMe,
    avatarUrl,
  }

  saveUserUpdate(updated)

  if (data.newPassword !== undefined) {
    saveCredentialUpdate({ userId: updated.id, password: data.newPassword })
  }

  return updated
}
