import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import { loginUserApi, registerUserApi, type RegisterUserData } from './auth'
import { fetchCredentials } from './credentials'
import { fetchSkillById, fetchSkills } from './skills'
import { fetchUserById, fetchUsers } from './users'

const registration: RegisterUserData = {
  email: ' NewUser@Example.com ',
  password: 'test-password',
  profile: {
    name: 'Мария',
    gender: 'female',
    cityId: 'moscow',
    birthDate: '1995-10-28',
    learningSubcategoryId: 'cooking',
  },
  skill: {
    title: 'Гитара',
    description: 'Покажу основные аккорды',
    subcategoryId: 'music-and-sound',
  },
}

const mockDatabase: Record<string, unknown[]> = {}

beforeEach(() => {
  localStorage.clear()
  mockDatabase['/db/users.json'] = []
  mockDatabase['/db/skills.json'] = []
  mockDatabase['/db/credentials.json'] = []
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => Response.json(mockDatabase[url])),
  )
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  localStorage.clear()
})

describe('registration storage', () => {
  it('saves the user, skill, and mock credential in one write and loads them by ID', async () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem')
    const { user, skill } = await registerUserApi(registration)

    expect(setItem).toHaveBeenCalledTimes(1)
    expect(user.email).toBe('newuser@example.com')
    expect(user.learningSubcategoryIds).toEqual(['cooking'])
    expect(user.avatarUrl).toBeNull()
    expect(skill.authorId).toBe(user.id)
    expect(skill.subcategoryId).toBe('music-and-sound')
    expect(skill.imageUrls).toEqual([])

    await expect(fetchUserById(user.id)).resolves.toEqual(user)
    await expect(fetchSkillById(skill.id)).resolves.toEqual(skill)
    await expect(fetchCredentials()).resolves.toEqual([
      { userId: user.id, password: registration.password },
    ])
  })

  it('loads the avatar and skill images in the selected order after saving', async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url === 'blob:avatar') {
        const response = new Response()
        vi.spyOn(response, 'blob').mockResolvedValue(
          new Blob(['avatar'], { type: 'image/png' }),
        )
        return response
      }
      return Response.json(mockDatabase[url])
    })
    vi.stubGlobal('fetch', fetchMock)

    const first = new File(['first'], 'first.jpg', { type: 'image/jpeg' })
    const second = new File(['second'], 'second.png', { type: 'image/png' })

    const { user, skill } = await registerUserApi({
      ...registration,
      profile: { ...registration.profile, avatarUrl: 'blob:avatar' },
      skill: { ...registration.skill, imageUrls: [first, second] },
    })

    expect((await fetchUserById(user.id))?.avatarUrl).toBe(
      `data:image/png;base64,${btoa('avatar')}`,
    )
    expect((await fetchSkillById(skill.id))?.imageUrls).toEqual([
      `data:image/jpeg;base64,${btoa('first')}`,
      `data:image/png;base64,${btoa('second')}`,
    ])
  })

  it('retries the same file after a read error without a partial save', async () => {
    const photo = new File(['photo'], 'photo.jpg', { type: 'image/jpeg' })
    const data = { ...registration, skill: { ...registration.skill, imageUrls: [photo] } }
    const error = new DOMException('Cannot read file', 'NotReadableError')

    vi.spyOn(FileReader.prototype, 'result', 'get').mockReturnValueOnce(null)
    vi.spyOn(FileReader.prototype, 'error', 'get').mockReturnValueOnce(error)

    await expect(registerUserApi(data)).rejects.toBe(error)
    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.REGISTRATIONS)).toBeNull()

    const { skill } = await registerUserApi(data)
    expect(skill.imageUrls).toEqual([`data:image/jpeg;base64,${btoa('photo')}`])
  })

  it('keeps unrelated mocks and prefers local records with the same identifiers', async () => {
    const first = await registerUserApi(registration)
    const second = await registerUserApi({ ...registration, email: 'second@example.com' })
    const mockUser = { ...first.user, id: 'mock-user' }
    const mockSkill = { ...first.skill, id: 'mock-skill', authorId: mockUser.id }
    const mockCredential = { userId: mockUser.id, password: 'mock-only' }
    mockDatabase['/db/users.json'] = [mockUser, { ...first.user, name: 'Старое имя' }]
    mockDatabase['/db/skills.json'] = [mockSkill, { ...first.skill, title: 'Старый навык' }]
    mockDatabase['/db/credentials.json'] = [
      mockCredential,
      { userId: first.user.id, password: 'old' },
    ]

    await expect(fetchUsers()).resolves.toEqual([mockUser, first.user, second.user])
    await expect(fetchSkills()).resolves.toEqual([mockSkill, first.skill, second.skill])
    await expect(fetchCredentials()).resolves.toEqual([
      mockCredential,
      { userId: first.user.id, password: registration.password },
      { userId: second.user.id, password: registration.password },
    ])
  })

  it('rejects a failed write without exposing partial registration data', async () => {
    const existing = await registerUserApi(registration)
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.REGISTRATIONS)
    const error = new DOMException('Storage is full', 'QuotaExceededError')
    vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw error
    })

    await expect(registerUserApi({ ...registration, email: 'new@example.com' })).rejects.toBe(error)
    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.REGISTRATIONS)).toBe(stored)
    await expect(fetchUsers()).resolves.toEqual([existing.user])
    await expect(fetchSkills()).resolves.toEqual([existing.skill])
    await expect(fetchCredentials()).resolves.toHaveLength(1)
  })
})

describe('loginUserApi', () => {
  const mockUser = {
    id: 'u1',
    name: 'Иван',
    email: 'ivan@example.com',
    cityId: 'moscow',
    birthDate: '1990-01-01',
    gender: 'male',
    avatarUrl: null,
    aboutMe: '',
    learningSubcategoryIds: [],
    createdAt: '2026-01-01T00:00:00.000Z',
  }

  it('логинит мокового пользователя, нормализуя email', async () => {
    mockDatabase['/db/users.json'] = [mockUser]
    mockDatabase['/db/credentials.json'] = [{ userId: 'u1', password: 'secret123' }]

    const user = await loginUserApi('  IVAN@example.com ', 'secret123')
    expect(user.id).toBe('u1')
  })

  it('логинит локально зарегистрированного пользователя', async () => {
    const { user } = await registerUserApi(registration)
    const logged = await loginUserApi(registration.email, registration.password)
    expect(logged.id).toBe(user.id)
  })

  it('бросает ошибку при неверном пароле', async () => {
    mockDatabase['/db/users.json'] = [mockUser]
    mockDatabase['/db/credentials.json'] = [{ userId: 'u1', password: 'correct' }]

    await expect(loginUserApi('ivan@example.com', 'wrong')).rejects.toThrow(
      'Неверный email или пароль',
    )
  })

  it('бросает ошибку при несуществующем email', async () => {
    mockDatabase['/db/users.json'] = []
    mockDatabase['/db/credentials.json'] = []

    await expect(loginUserApi('unknown@example.com', '12345678')).rejects.toThrow(
      'Неверный email или пароль',
    )
  })
})
