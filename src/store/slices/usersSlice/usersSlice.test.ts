import { configureStore } from '@reduxjs/toolkit'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchUsers, type User } from '@/entities/user'
import usersReducer, {
  loadUsers,
  selectUserById,
  selectUsers,
  selectUsersError,
  selectUsersStatus,
  updateUser,
} from './usersSlice'

vi.mock('@/entities/user')

const user: User = {
  id: 'u1',
  name: 'Иван',
  email: 'ivan@example.com',
  cityId: 'saint-petersburg',
  birthDate: '1990-05-15',
  gender: 'male',
  avatarUrl: null,
  aboutMe: '',
  learningSubcategoryIds: [],
  createdAt: '2025-01-10T09:00:00.000Z',
}
const users = [user, { ...user, id: 'u2', name: 'Анна', email: 'anna@example.com' }]
const createStore = () => configureStore({ reducer: { users: usersReducer } })

describe('usersSlice', () => {
  beforeEach(() => {
    vi.mocked(fetchUsers).mockReset().mockResolvedValue(users)
  })

  it('начинает с пустого списка без загрузки и ошибки', () => {
    const state = createStore().getState()

    expect(selectUsers(state)).toEqual([])
    expect(selectUsersStatus(state)).toBe('idle')
    expect(selectUsersError(state)).toBeNull()
  })

  it('загружает список и находит пользователя по ID', async () => {
    const { dispatch, getState } = createStore()
    const request = dispatch(loadUsers())
    expect(selectUsersStatus(getState())).toBe('loading')
    await request

    const state = getState()
    expect(selectUsersStatus(state)).toBe('succeeded')
    expect(selectUsers(state)).toEqual(users)
    expect(selectUserById(state, 'u2')).toEqual(users[1])
    expect(selectUserById(state, 'unknown')).toBeUndefined()
  })

  it('не запускает второй запрос, пока выполняется первый', async () => {
    const { dispatch, getState } = createStore()
    await Promise.all([dispatch(loadUsers()), dispatch(loadUsers())])

    expect(fetchUsers).toHaveBeenCalledTimes(1)
    expect(selectUsersStatus(getState())).toBe('succeeded')
    expect(selectUsersError(getState())).toBeNull()
  })

  it('сбрасывает ошибку и разрешает повторную загрузку', async () => {
    const { dispatch, getState } = createStore()
    vi.mocked(fetchUsers).mockRejectedValueOnce(new Error('Ошибка сети'))

    await dispatch(loadUsers())
    expect(selectUsersStatus(getState())).toBe('failed')
    expect(selectUsersError(getState())).toBe('Ошибка сети')

    const retry = dispatch(loadUsers())
    expect(selectUsersStatus(getState())).toBe('loading')
    expect(selectUsersError(getState())).toBeNull()
    await retry

    expect(selectUsersStatus(getState())).toBe('succeeded')
    expect(selectUsersError(getState())).toBeNull()
    expect(selectUsers(getState())).toEqual(users)
  })

  it('updateUser обновляет существующего пользователя по ID', async () => {
    const { dispatch, getState } = createStore()
    await dispatch(loadUsers())

    dispatch(updateUser({ ...user, name: 'Новое имя', aboutMe: 'Новое описание' }))

    const updated = selectUserById(getState(), 'u1')
    expect(updated?.name).toBe('Новое имя')
    expect(updated?.aboutMe).toBe('Новое описание')
    expect(selectUsers(getState())).toHaveLength(2)
  })

  it('updateUser добавляет пользователя, если его нет в списке', () => {
    const { dispatch, getState } = createStore()

    dispatch(updateUser(user))

    expect(selectUsers(getState())).toEqual([user])
  })
})
