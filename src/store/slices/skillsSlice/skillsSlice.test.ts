import { configureStore } from '@reduxjs/toolkit'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchSkills } from '@/api/skills'
import type { Skill } from '@/shared/types'
import {
  loadSkills,
  selectSkillById,
  selectSkills,
  selectSkillsByAuthorId,
  selectSkillsError,
  selectSkillsLoading,
  skillsReducer,
} from './skillsSlice'

vi.mock('@/api/skills', () => ({
  fetchSkills: vi.fn(),
}))

const mockedFetchSkills = vi.mocked(fetchSkills)

const mockSkills: Skill[] = [
  {
    id: 's1',
    authorId: 'u1',
    title: 'Барабаны',
    subcategoryId: 'music-and-sound',
    description: 'Описание первого навыка',
    imageUrls: [],
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 's2',
    authorId: 'u2',
    title: 'Фотография',
    subcategoryId: 'photography',
    description: 'Описание второго навыка',
    imageUrls: ['/skills/photo-1.jpg'],
    createdAt: '2026-01-02T00:00:00.000Z',
  },
]

function createTestStore() {
  return configureStore({
    reducer: {
      skills: skillsReducer,
    },
  })
}

describe('skillsSlice', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('has correct initial state', () => {
    const store = createTestStore()

    expect(store.getState().skills).toEqual({
      items: [],
      loading: false,
      error: null,
    })
  })

  it('sets loading on pending and stores skills on fulfilled', async () => {
    let resolveFetch: ((value: Skill[]) => void) | undefined
    mockedFetchSkills.mockImplementation(
      () =>
        new Promise<Skill[]>((resolve) => {
          resolveFetch = resolve
        }),
    )

    const store = createTestStore()
    const promise = store.dispatch(loadSkills())

    expect(selectSkillsLoading(store.getState())).toBe(true)
    expect(selectSkillsError(store.getState())).toBeNull()

    resolveFetch?.(mockSkills)
    await promise

    expect(selectSkillsLoading(store.getState())).toBe(false)
    expect(selectSkillsError(store.getState())).toBeNull()
    expect(selectSkills(store.getState())).toEqual(mockSkills)
    expect(selectSkillById(store.getState(), 's1')).toEqual(mockSkills[0])
    expect(selectSkillById(store.getState(), 'unknown')).toBeUndefined()
    expect(selectSkillsByAuthorId(store.getState(), 'u2')).toEqual([mockSkills[1]])
    expect(selectSkillsByAuthorId(store.getState(), 'unknown')).toEqual([])
  })

  it('stores error on rejected and allows retry', async () => {
    mockedFetchSkills.mockRejectedValueOnce(new Error('Failed to fetch skills'))
    mockedFetchSkills.mockResolvedValueOnce(mockSkills)

    const store = createTestStore()

    await store.dispatch(loadSkills())

    expect(selectSkillsLoading(store.getState())).toBe(false)
    expect(selectSkillsError(store.getState())).toBe('Failed to fetch skills')
    expect(selectSkills(store.getState())).toEqual([])

    await store.dispatch(loadSkills())

    expect(selectSkillsLoading(store.getState())).toBe(false)
    expect(selectSkillsError(store.getState())).toBeNull()
    expect(selectSkills(store.getState())).toEqual(mockSkills)
  })
})
