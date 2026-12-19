import type { Credentials } from '@/shared/types'

export async function fetchCredentials(): Promise<Credentials[]> {
  const response = await fetch('/db/credentials.json')
  if (!response.ok) throw new Error('Failed to fetch credentials')
  return response.json()
}
