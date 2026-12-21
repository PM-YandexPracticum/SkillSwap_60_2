import type { Credentials } from '@/shared/types'
import { mergeByKey, readRegistrations } from './registrationStorage'

export async function fetchCredentials(): Promise<Credentials[]> {
  const response = await fetch('/db/credentials.json')
  if (!response.ok) throw new Error('Failed to fetch credentials')
  const mocks: Credentials[] = await response.json()
  return mergeByKey(
    mocks,
    readRegistrations().map(({ credentials }) => credentials),
    'userId',
  )
}
