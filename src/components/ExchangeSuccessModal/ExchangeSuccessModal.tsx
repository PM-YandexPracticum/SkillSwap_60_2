import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal/Modal'
import notificationIcon from '@/shared/assets/icons/notification.svg'
import styles from '@/components/RegistrationSuccessModal/RegistrationSuccessModal.module.css'

export function ExchangeSuccessModal({ onClose }: { onClose: () => void }) {
  const title = 'Вы предложили обмен'

  return (
    <Modal ariaLabel={title} className={styles.modal} onClose={onClose}>
      <div>
        <img src={notificationIcon} alt="" className={styles.icon} />
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>Теперь дождитесь подтверждения. Вам придёт уведомление</p>
        <Button size="form" className={styles.button} onClick={onClose}>
          Готово
        </Button>
      </div>
    </Modal>
  )
}
