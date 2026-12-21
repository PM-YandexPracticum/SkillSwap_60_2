import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { AuthLayout } from '@/components/ui/AuthLayout/AuthLayout'
import { AuthIllustration } from '@/components/ui/AuthIllustration/AuthIllustration'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo/Logo'
import { LoginForm, type LoginCredentials } from '@/widgets/LoginForm'
import styles from './LoginPage.module.css'
import crossIcon from '@/shared/assets/icons/cross.svg'
import { useCloseAuthPage } from '@/components/app/router/authNavigation'
import { loginUser } from '@/store/slices/authSlice/authSlice'
import type { AppDispatch } from '@/store'

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>()
  const handleClose = useCloseAuthPage()
  const [error, setError] = useState<string>()

  const handleSubmit = async (credentials: LoginCredentials) => {
    setError(undefined)

    try {
      await dispatch(loginUser(credentials)).unwrap()
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Не удалось войти')
    }
  }

  const illustration = (
    <AuthIllustration
      title="Добро пожаловать в SkillSwap!"
      description="Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми"
    />
  )

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Logo />

        <Button
          variant="outline"
          size="form"
          className={styles.closeButton}
          onClick={handleClose}
          type="button"
        >
          Закрыть
          <img className={styles.closeIcon} src={crossIcon} alt="" />
        </Button>
      </header>

      <main className={styles.content}>
        <AuthLayout
          leftContent={<LoginForm onSubmit={handleSubmit} error={error} />}
          rightContent={illustration}
        />
      </main>
    </div>
  )
}
