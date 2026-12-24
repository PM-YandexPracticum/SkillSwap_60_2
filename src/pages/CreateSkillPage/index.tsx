import { RegistrationSuccessModal } from '@/components/RegistrationSuccessModal'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  clearRegistrationSuccess,
  selectIsRegistrationSuccess,
} from '@/store/slices/authSlice/authSlice'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { sendSwapRequest } from '@/store/slices/requestsSlice/requestsThunks'
import { selectRequestStatusBySkill } from '@/store/slices/requestsSlice'
import { ExchangeSuccessModal } from '@/components/ExchangeSuccessModal'
import { Toast } from '@/components/ui/Toast'

export default function CreateSkillPage() {
  const dispatch = useAppDispatch()
  const isRegistrationSuccess = useAppSelector(selectIsRegistrationSuccess)
  const { id } = useParams<{ id: string }>()
  const currentUserId = useAppSelector((state) => state.auth.session?.id)
  const targetUser = useAppSelector((state) =>
    id ? state.users.items.find((user) => user.id === id) : undefined,
  )
  const requestStatus = useAppSelector((state) =>
    selectRequestStatusBySkill(state, id ?? ''),
  )
  const [isExchangeSuccessOpen, setIsExchangeSuccessOpen] = useState(false)
  const [isToastVisible, setIsToastVisible] = useState(false)

  const handleCloseRegistrationSuccess = () => {
    dispatch(clearRegistrationSuccess())
  }

  const handleExchange = () => {
    if (!currentUserId || !id || requestStatus) return
    void dispatch(sendSwapRequest({ fromUserId: currentUserId, toUserId: id, skillId: id }))
    setIsExchangeSuccessOpen(true)
    setIsToastVisible(true)
  }

  return (
    <>
      <main>
        <h1>CreateSkillPage</h1>
        <p>Страница в разработке</p>
        {currentUserId && (
          <Button
            variant="outline"
            disabled={Boolean(requestStatus)}
            onClick={handleExchange}
          >
            {requestStatus ? 'Обмен предложен' : 'Предложить обмен'}
          </Button>
        )}
      </main>
      {isRegistrationSuccess && (
        <RegistrationSuccessModal onClose={handleCloseRegistrationSuccess} />
      )}
      {isExchangeSuccessOpen && (
        <ExchangeSuccessModal onClose={() => setIsExchangeSuccessOpen(false)} />
      )}
      {isToastVisible && targetUser && (
        <Toast
          title={`Вы предложили обмен ${targetUser.name}`}
          userId={id ?? ''}
          onNavigate={() => undefined}
          onClose={() => setIsToastVisible(false)}
        />
      )}
    </>
  )
}
