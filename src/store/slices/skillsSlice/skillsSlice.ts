import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { fetchSkills } from '@/api/skills'
import type { Skill } from '@/shared/types'

export interface SkillsState {
  items: Skill[]
  loading: boolean
  error: string | null
}

const initialState: SkillsState = {
  items: [],
  loading: false,
  error: null,
}

export const loadSkills = createAsyncThunk<Skill[], void, { rejectValue: string }>(
  'skills/loadSkills',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchSkills()
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Не удалось загрузить навыки')
    }
  },
)

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {
    addSkill(state, action: PayloadAction<Skill>) {
      state.items.push(action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadSkills.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadSkills.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
        state.error = null
      })
      .addCase(loadSkills.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? action.error.message ?? 'Не удалось загрузить навыки'
      })
  },
})

export const { addSkill } = skillsSlice.actions

export const skillsReducer = skillsSlice.reducer
export default skillsReducer

export interface SkillsRootState {
  skills: SkillsState
}

export const selectSkills = (state: SkillsRootState) => state.skills.items

export const selectSkillsLoading = (state: SkillsRootState) => state.skills.loading

export const selectSkillsError = (state: SkillsRootState) => state.skills.error

export const selectSkillById = (state: SkillsRootState, skillId: string) =>
  state.skills.items.find((skill) => skill.id === skillId)

export const selectSkillsByAuthorId = (state: SkillsRootState, authorId: string) =>
  state.skills.items.filter((skill) => skill.authorId === authorId)
