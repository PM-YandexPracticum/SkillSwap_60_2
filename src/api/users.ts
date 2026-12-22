import type { User } from '@/entities/user/model/types'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import { mergeByKey, readRegistrations } from './registrationStorage'

const BASE_URL = '/db'

export function readUserUpdates(): User[] {
  const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_UPDATES)
  if (!raw) return []

  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as User[]) : []
  } catch {
    return []
  }
}

export function saveUserUpdate(user: User): void {
  const current = readUserUpdates()
  const next = [...current.filter((item) => item.id !== user.id), user]
  localStorage.setItem(LOCAL_STORAGE_KEYS.USER_UPDATES, JSON.stringify(next))
}

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${BASE_URL}/users.json`)
  if (!response.ok) throw new Error('Failed to fetch users')

  const mocks: User[] = await response.json()
  const registered = readRegistrations().map(({ user }) => user)
  const updates = readUserUpdates()

  return mergeByKey(mocks, [...registered, ...updates], 'id')
}

export async function fetchUserById(id: string): Promise<User | undefined> {
  const users = await fetchUsers()
  return users.find((user) => user.id === id)
}
