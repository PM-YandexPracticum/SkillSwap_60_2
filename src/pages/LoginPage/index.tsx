import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/components/ui/AuthLayout/AuthLayout'
import { AuthIllustration } from '@/components/ui/AuthIllustration/AuthIllustration'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo/Logo'
import { LoginForm } from '@/widgets/LoginForm'
import { ROUTES } from '@/shared/lib/constants'
import styles from './LoginPage.module.css'
import crossIcon from '@/shared/assets/icons/cross.svg'

export default function LoginPage() {
  const navigate = useNavigate()

  const handleClose = () => {
    navigate(ROUTES.HOME)
  }

  const handleSubmit = () => {
    // TODO: подключить авторизацию, когда будет готов Redux/API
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
          leftContent={<LoginForm onSubmit={handleSubmit} />}
          rightContent={illustration}
        />
      </main>
    </div>
  )
}
