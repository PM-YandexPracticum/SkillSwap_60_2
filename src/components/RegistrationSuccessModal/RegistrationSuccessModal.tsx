import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal/Modal'
import styles from './RegistrationSuccessModal.module.css'

interface RegistrationSuccessModalProps {
  onClose: () => void
}

export function RegistrationSuccessModal({ onClose }: RegistrationSuccessModalProps) {
  return (
    <Modal
      title="Ваше предложение создано"
      subtitle="Теперь ваше предложение доступно другим пользователям"
      className={styles.modal}
      showCloseButton
      onClose={onClose}
      footer={
        <Button size="form" onClick={onClose}>
          Готово
        </Button>
      }
    />
  )
}
