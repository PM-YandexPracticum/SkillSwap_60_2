import { configureStore } from '@reduxjs/toolkit'
import { skillsReducer } from '@/store/slices/skillsSlice'
import authReducer from './slices/authSlice/authSlice'
import usersReducer from './slices/usersSlice/usersSlice'
import { favoritesReducer } from './slices/favoritesSlice/favoritesSlice'
// Импортируй свои slice'ы здесь по мере их создания:
// import skillsReducer from '@/entities/skill/model/skillsSlice'

export const store = configureStore({
  reducer: {
    skills: skillsReducer,
    users: usersReducer,
    auth: authReducer,
    favorites: favoritesReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
