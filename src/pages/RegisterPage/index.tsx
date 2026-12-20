import { RegistrationFlow } from '@/components/RegistrationFlow'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo/Logo'
import crossIcon from '@/shared/assets/icons/cross.svg'
import styles from './RegisterPage.module.css'
import { useCloseAuthPage } from '@/components/app/router/authNavigation'

export default function RegisterPage() {
  const handleClose = useCloseAuthPage()

  function handleComplete() {
    window.alert('Регистрация завершена')
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Logo />
        <Button
          className={styles.closeButton}
          variant="outline"
          size="form"
          onClick={handleClose}
        >
          Закрыть
          <img className={styles.closeIcon} src={crossIcon} alt="" />
        </Button>
      </header>

      <main className={styles.content}>
        <RegistrationFlow onComplete={handleComplete} />
      </main>
    </div>
  )
}