import type { Skill } from '@/shared/types'
import { mergeByKey, readRegistrations } from './registrationStorage'

const BASE_URL = '/db'

export async function fetchSkills(): Promise<Skill[]> {
  const response = await fetch(`${BASE_URL}/skills.json`)
  if (!response.ok) throw new Error('Failed to fetch skills')
  const mocks: Skill[] = await response.json()
  return mergeByKey(
    mocks,
    readRegistrations().map(({ skill }) => skill),
    'id',
  )
}

export async function fetchSkillById(id: string): Promise<Skill | undefined> {
  const skills = await fetchSkills()
  return skills.find((skill) => skill.id === id)
}
