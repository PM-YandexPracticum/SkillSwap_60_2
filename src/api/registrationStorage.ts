import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import type { Credentials, Skill, User } from '@/shared/types'

interface RegistrationRecord {
  user: User
  skill: Skill
  credentials: Credentials
}

export function readRegistrations(): RegistrationRecord[] {
  const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.REGISTRATIONS)
  if (raw === null) return []

  const records: unknown = JSON.parse(raw)
  if (!Array.isArray(records)) throw new Error('Invalid registration storage')
  return records as RegistrationRecord[]
}

export function saveRegistration(registration: RegistrationRecord): void {
  const records = [...readRegistrations(), registration]
  localStorage.setItem(LOCAL_STORAGE_KEYS.REGISTRATIONS, JSON.stringify(records))
}

export function mergeByKey<T, K extends keyof T>(mocks: T[], local: T[], key: K): T[] {
  const entries = [...mocks, ...local].map((item) => [item[key], item] as const)
  return Array.from(new Map(entries).values())
}
