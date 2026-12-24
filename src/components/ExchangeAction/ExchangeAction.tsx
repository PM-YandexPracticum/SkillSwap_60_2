import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { ExchangeSuccessModal } from '@/components/ExchangeSuccessModal'
import { Button } from '@/components/ui/Button'
import { Toast } from '@/components/ui/Toast'
import clockIcon from '@/shared/assets/icons/clock.svg'
import { ROUTES } from '@/shared/lib/constants'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectRequestStatusBySkill } from '@/store/slices/requestsSlice'
import { sendSwapRequest } from '@/store/slices/requestsSlice/requestsThunks'
import styles from './ExchangeAction.module.css'

interface ExchangeActionProps {
  skillId: string
  authorId: string
  authorName: string
  className?: string
}

export function ExchangeAction({
  skillId,
  authorId,
  authorName,
  className,
}: ExchangeActionProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const currentUserId = useAppSelector((state) => state.auth.session?.id)
  const status = useAppSelector((state) =>
    currentUserId ? selectRequestStatusBySkill(state, skillId) : null,
  )
  const [isSending, setIsSending] = useState(false)
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)
  const [isToastVisible, setIsToastVisible] = useState(false)
  const [error, setError] = useState<string>()

  if (currentUserId === authorId) return null

  const handleCloseSuccess = () => {
    setIsSuccessOpen(false)
    setIsToastVisible(true)
  }

  const handleExchange = async () => {
    if (!currentUserId) {
      navigate(ROUTES.LOGIN, { state: { from: location } })
      return
    }

    if (status || isSending) return
    setError(undefined)
    setIsSending(true)
    try {
      const request = await dispatch(
        sendSwapRequest({ fromUserId: currentUserId, toUserId: authorId, skillId }),
      ).unwrap()
      if (request) {
        setIsSuccessOpen(true)
      }
    } catch {
      setError('Не удалось предложить обмен. Попробуйте ещё раз.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <>
      <Button
        type="button"
        variant={status ? 'outline' : 'primary'}
        size="form"
        className={[className, status && styles.sent].filter(Boolean).join(' ')}
        onClick={handleExchange}
        disabled={Boolean(status) || isSending}
      >
        {status && <img className={styles.clock} src={clockIcon} alt="" />}
        {status ? 'Обмен предложен' : 'Предложить обмен'}
      </Button>
      {error && <p role="alert">{error}</p>}
      {isSuccessOpen && <ExchangeSuccessModal onClose={handleCloseSuccess} />}
      {isToastVisible && createPortal(
        <div className={styles.toast}>
          <Toast
            title={`Вы предложили обмен ${authorName}`}
            userId={authorId}
            onNavigate={() => {
              navigate(ROUTES.SKILL.replace(':id', () => skillId))
              setIsToastVisible(false)
            }}
            onClose={() => setIsToastVisible(false)}
          />
        </div>,
        document.body,
      )}
    </>
  )
}