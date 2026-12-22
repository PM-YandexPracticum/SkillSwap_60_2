import { useSelector } from 'react-redux'
import type { RootState } from '@/store'
import {
  selectIsAuthenticated,
  selectIsSessionRestored,
} from '@/store/slices/authSlice/authSlice'
import {
  selectUsersStatus,
  selectUsersError,
} from '@/store/slices/usersSlice/usersSlice'
import { selectSkillsError } from '@/store/slices/skillsSlice'

export function useAppStatus() {
  const usersStatus = useSelector((state: RootState) => selectUsersStatus(state))
  const usersError = useSelector((state: RootState) => selectUsersError(state))
  const skillsLoading = useSelector((state: RootState) => state.skills.loading)
  const skillsError = useSelector((state: RootState) => selectSkillsError(state))
  const isRestored = useSelector((state: RootState) => selectIsSessionRestored(state))
  const isAuthenticated = useSelector((state: RootState) => selectIsAuthenticated(state))

  return {
    usersStatus,
    usersError,
    skillsLoading,
    skillsError,
    isRestored,
    isAuthenticated,
    isSessionRestoring: !isRestored,
    isGuest: isRestored && !isAuthenticated,
    isLoading: !isRestored || usersStatus === 'loading' || skillsLoading,
    isError: usersStatus === 'failed' || skillsError !== null,
  }
}
