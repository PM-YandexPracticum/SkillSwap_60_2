import { configureStore } from '@reduxjs/toolkit'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as authApi from '@/api/auth'
import { getAuthUser, saveAuthUser } from '@/features/auth/model/authUtils'
import { LOCAL_STORAGE_KEYS } from '@/shared/lib/constants'
import type { User } from '@/shared/types'
import usersReducer, { loadUsers } from '../usersSlice/usersSlice'
import authReducer, {
  createSession,
  loginUser,
  logout,
  restoreSession,
  selectCurrentUser,
  selectIsAuthenticated,
  selectIsSessionRestored,
} from './authSlice'

const createStore = () =>
  configureStore({ reducer: { auth: authReducer, users: usersReducer } })
const account = { id: 'u1', name: 'Иван', email: 'ivan@example.com' }
const user: User = {
  ...account,
  cityId: 'saint-petersburg',
  birthDate: '1990-05-15',
  gender: 'male',
  avatarUrl: null,
  aboutMe: '',
  learningSubcategoryIds: [],
  createdAt: '2025-01-10T09:00:00.000Z',
}

describe('authSlice', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('сохраняет только данные сессии в Redux и localStorage', () => {
    const { dispatch, getState } = createStore()
    dispatch(createSession(user))

    expect(selectIsAuthenticated(getState())).toBe(true)
    expect(getState().auth.session).toEqual({ ...account, token: expect.any(String) })
    expect(getAuthUser()).toEqual(getState().auth.session)
  })

  it('восстанавливает сохранённую сессию', () => {
    const saved = saveAuthUser(account)
    const { dispatch, getState } = createStore()
    expect(selectIsSessionRestored(getState())).toBe(false)

    dispatch(restoreSession())

    expect(selectIsSessionRestored(getState())).toBe(true)
    expect(selectIsAuthenticated(getState())).toBe(true)
    expect(getState().auth.session).toEqual(saved)
  })

  it.each([null, '{', '{}', JSON.stringify(account), JSON.stringify({ ...account, token: ' ' })])(
    'переходит в гостевой режим при отсутствии или повреждении сессии: %s',
    (raw) => {
      if (raw !== null) localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, raw)
      const { dispatch, getState } = createStore()
      dispatch(restoreSession())

      expect(selectIsSessionRestored(getState())).toBe(true)
      expect(selectIsAuthenticated(getState())).toBe(false)
      expect(getState().auth.session).toBeNull()
    },
  )

  it('при выходе удаляет сессию из Redux и localStorage', () => {
    const { dispatch, getState } = createStore()
    dispatch(createSession(account))
    dispatch(loadUsers.fulfilled([user], 'loaded'))
    dispatch(logout())

    expect(selectIsAuthenticated(getState())).toBe(false)
    expect(selectCurrentUser(getState())).toBeUndefined()
    expect(localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER)).toBeNull()
  })

  it('сбрасывает сессию в Redux даже при ошибке удаления из localStorage', () => {
    const { dispatch, getState } = createStore()
    dispatch(createSession(account))
    const error = new DOMException('Нет доступа к хранилищу', 'SecurityError')
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementationOnce(() => {
      throw error
    })

    expect(() => dispatch(logout())).toThrow(error.message)
    expect(getState().auth.session).toBeNull()
  })

  it('возвращает актуальный профиль по ID из сессии', () => {
    const { dispatch, getState } = createStore()
    dispatch(createSession(account))
    expect(selectCurrentUser(getState())).toBeUndefined()

    dispatch(loadUsers.fulfilled([user], 'first'))
    expect(selectCurrentUser(getState())).toEqual(user)

    const updated = { ...user, name: 'Новое имя' }
    dispatch(loadUsers.fulfilled([{ ...user, id: 'u2' }, updated], 'second'))
    expect(selectCurrentUser(getState())).toEqual(updated)
  })

  it('loginUser создаёт сессию при успешном входе', async () => {
    const spy = vi.spyOn(authApi, 'loginUserApi').mockResolvedValue(user)
    const { dispatch, getState } = createStore()

    const result = await dispatch(
      loginUser({ email: 'ivan@example.com', password: 'secret123' }),
    )

    expect(result.type).toBe('auth/loginUser/fulfilled')
    expect(spy).toHaveBeenCalledWith('ivan@example.com', 'secret123')
    expect(selectIsAuthenticated(getState())).toBe(true)
    expect(getState().auth.session).toEqual({ ...account, token: expect.any(String) })
    expect(getAuthUser()).toEqual(getState().auth.session)
  })

  it('loginUser возвращает ошибку и не создаёт сессию при неверных данных', async () => {
    vi.spyOn(authApi, 'loginUserApi').mockRejectedValue(
      new Error('Неверный email или пароль'),
    )
    const { dispatch, getState } = createStore()

    const result = await dispatch(
      loginUser({ email: 'ivan@example.com', password: 'wrong' }),
    )

    expect(result.type).toBe('auth/loginUser/rejected')
    expect((result as { payload?: string }).payload).toBe('Неверный email или пароль')
    expect(selectIsAuthenticated(getState())).toBe(false)
    expect(getState().auth.session).toBeNull()
    expect(getAuthUser()).toBeNull()
  })
})
