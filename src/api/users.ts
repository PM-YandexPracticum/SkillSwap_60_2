import type { User } from '@/entities/user/model/types'
import { mergeByKey, readRegistrations } from './registrationStorage'

const BASE_URL = '/db'

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${BASE_URL}/users.json`)
  if (!response.ok) throw new Error('Failed to fetch users')
  const mocks: User[] = await response.json()
  return mergeByKey(
    mocks,
    readRegistrations().map(({ user }) => user),
    'id',
  )
}

export async function fetchUserById(id: string): Promise<User | undefined> {
  const users = await fetchUsers()
  return users.find((user) => user.id === id)
}
