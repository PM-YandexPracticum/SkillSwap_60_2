import { describe, it, expect } from 'vitest'
import { normalizeTag, toSkillAuthorCardProps } from '../lib/skillAuthorCardUtils'
import type { User } from '@/shared/types'
import type { Skill } from '@/entities/skill/model/types'

const mockUser: User = {
  id: 'u1',
  name: 'Иван',
  email: 'ivan@example.com',
  cityId: 'saint-petersburg',
  birthDate: '1990-05-15',
  gender: 'male',
  avatarUrl: '/avatars/ivan.jpg',
  aboutMe: 'Привет!',
  learningSubcategoryIds: ['video-editing', 'unknown-id'],
  createdAt: '2025-01-10T09:00:00.000Z',
}

const mockSkills: Skill[] = [
  {
    id: 's1',
    authorId: 'u1',
    title: 'Основы ритма',
    subcategoryId: 'music-and-sound',
    description: '',
    imageUrls: [],
    createdAt: '2025-01-10T09:00:00.000Z',
  },
  {
    id: 's2',
    authorId: 'u2',
    title: 'Фотография',
    subcategoryId: 'photography',
    description: '',
    imageUrls: [],
    createdAt: '2025-01-10T09:00:00.000Z',
  },
]

describe('normalizeTag', () => {
  it('строку превращает в объект', () => {
    expect(normalizeTag('Барабаны')).toEqual({ label: 'Барабаны' })
  })

  it('объект возвращает как есть', () => {
    const tag = { label: 'Видеомонтаж', categoryId: 'art' }
    expect(normalizeTag(tag)).toBe(tag)
  })
})

describe('toSkillAuthorCardProps', () => {
  it('canTeach — названия подкатегорий по subcategoryId', () => {
    const { canTeach } = toSkillAuthorCardProps(mockUser, mockSkills)
    expect(canTeach).toEqual([{ label: 'Музыка и звук', categoryId: 'art' }])
  })

  it('canTeach не включает навыки других авторов', () => {
    const { canTeach } = toSkillAuthorCardProps(mockUser, mockSkills)
    expect(canTeach).not.toEqual(
      expect.arrayContaining([expect.objectContaining({ label: 'Фотография' })]),
    )
  })

  it('canTeach пуст, если у автора нет навыков', () => {
    const { canTeach } = toSkillAuthorCardProps(mockUser, [])
    expect(canTeach).toEqual([])
  })

  it('canTeach пропускает навыки с неизвестным subcategoryId', () => {
    const skills: Skill[] = [{ ...mockSkills[0], subcategoryId: 'unknown-sub' }]
    const { canTeach } = toSkillAuthorCardProps(mockUser, skills)
    expect(canTeach).toEqual([])
  })

  it('wantsToLearn — названия и categoryId по learningSubcategoryIds', () => {
    const { wantsToLearn } = toSkillAuthorCardProps(mockUser, mockSkills)
    expect(wantsToLearn).toEqual([{ label: 'Видеомонтаж', categoryId: 'art' }])
  })

  it('wantsToLearn отбрасывает неизвестные id', () => {
    const { wantsToLearn } = toSkillAuthorCardProps(mockUser, mockSkills)
    expect(wantsToLearn).toHaveLength(1)
  })

  it('wantsToLearn пуст, если learningSubcategoryIds пуст', () => {
    const user = { ...mockUser, learningSubcategoryIds: [] }
    const { wantsToLearn } = toSkillAuthorCardProps(user, mockSkills)
    expect(wantsToLearn).toEqual([])
  })
})
