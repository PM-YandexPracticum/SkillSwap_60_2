import { RegistrationSuccessModal } from '@/components/RegistrationSuccessModal'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  clearRegistrationSuccess,
  selectIsRegistrationSuccess,
} from '@/store/slices/authSlice/authSlice'

export default function CreateSkillPage() {
  const dispatch = useAppDispatch()
  const isRegistrationSuccess = useAppSelector(selectIsRegistrationSuccess)

  const handleCloseRegistrationSuccess = () => {
    dispatch(clearRegistrationSuccess())
  }

  return (
    <>
      <main>
        <h1>CreateSkillPage</h1>
        <p>Страница в разработке</p>
      </main>
      {isRegistrationSuccess && (
        <RegistrationSuccessModal onClose={handleCloseRegistrationSuccess} />
      )}
    </>
  )
}
