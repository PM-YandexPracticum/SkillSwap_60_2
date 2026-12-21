import type { Credentials } from '@/shared/types'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import { mergeByKey, readRegistrations } from './registrationStorage'

export interface CredentialUpdate {
  userId: string
  password: string
}

export function readCredentialUpdates(): CredentialUpdate[] {
  const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.CREDENTIAL_UPDATES)
  if (!raw) return []

  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as CredentialUpdate[]) : []
  } catch {
    return []
  }
}

export function saveCredentialUpdate(update: CredentialUpdate): void {
  const current = readCredentialUpdates()
  const next = [
    ...current.filter((item) => item.userId !== update.userId),
    update,
  ]
  localStorage.setItem(
    LOCAL_STORAGE_KEYS.CREDENTIAL_UPDATES,
    JSON.stringify(next),
  )
}

export async function fetchCredentials(): Promise<Credentials[]> {
  const response = await fetch('/db/credentials.json')
  if (!response.ok) throw new Error('Failed to fetch credentials')

  const mocks: Credentials[] = await response.json()
  const registered = readRegistrations().map(({ credentials }) => credentials)
  const updates = readCredentialUpdates()

  return mergeByKey(mocks, [...registered, ...updates], 'userId')
}
