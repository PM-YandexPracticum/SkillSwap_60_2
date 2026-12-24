import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal/Modal'
import styles from './RegistrationSuccessModal.module.css'
import doneIcon from '@/shared/assets/icons/Done.png'

interface RegistrationSuccessModalProps {
  onClose: () => void
}

export function RegistrationSuccessModal({ onClose }: RegistrationSuccessModalProps) {
  const title = 'Ваше предложение создано'

  return (
    <Modal ariaLabel={title} className={styles.modal} onClose={onClose}>
      <div>
        <img src={doneIcon} alt="" className={styles.icon} />
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>Теперь вы можете предложить обмен</p>
        <Button size="form" className={styles.button} onClick={onClose}>
          Готово
        </Button>
      </div>
    </Modal>
  )
}
