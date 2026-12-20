import { createAsyncThunk } from '@reduxjs/toolkit'
import { registerUserApi, type RegisterUserData } from '@/api/auth'
import { createSession, setRegistrationSuccess } from './authSlice'
import { addUser } from '../usersSlice/usersSlice'
import { addSkill } from '../skillsSlice/skillsSlice'
import type { Skill, User } from '@/shared/types'
import type { RootState, AppDispatch } from '@/store'

interface RegisterResult {
  user: User
  skill: Skill
}

export const registerUser = createAsyncThunk<
  RegisterResult,
  RegisterUserData,
  { state: RootState; dispatch: AppDispatch; rejectValue: string }
>('auth/registerUser', async (data, { dispatch, rejectWithValue }) => {
  try {
    const { user, skill } = await registerUserApi(data)

    dispatch(addUser(user))
    dispatch(addSkill(skill))
    dispatch(createSession({ id: user.id, name: user.name, email: user.email }))
    dispatch(setRegistrationSuccess(true))

    return { user, skill }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Не удалось завершить регистрацию'
    return rejectWithValue(message)
  }
})
