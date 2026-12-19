import { configureStore } from '@reduxjs/toolkit'
import { skillsReducer } from '@/store/slices/skillsSlice'
import authReducer from './slices/authSlice/authSlice'
import usersReducer from './slices/usersSlice/usersSlice'
// Импортируй свои slice'ы здесь по мере их создания:
// import skillsReducer from '@/entities/skill/model/skillsSlice'

export const store = configureStore({
  reducer: {
    skills: skillsReducer,
    users: usersReducer,
    // skills: skillsReducer,
    auth: authReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch