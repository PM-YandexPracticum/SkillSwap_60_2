import { Link, useLocation } from 'react-router-dom'
import { CredentialsFields } from '@/widgets/CredentialsFields/CredentialsFields'
import { Button } from '@/components/ui/Button'
import styles from './RegisterCredentialsStep.module.css'
import { ROUTES } from '@/shared/lib/constants'

interface RegisterCredentialsStepProps {
  email: string
  password: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  emailError?: string
  passwordError?: string
  onNext: () => void
  loginUrl?: string
}

export const RegisterCredentialsStep = ({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  emailError,
  passwordError,
  onNext,
  loginUrl = ROUTES.LOGIN,
}: RegisterCredentialsStepProps) => {
  const { state } = useLocation()

  return (
    <div className={styles.container}>
      <CredentialsFields
        email={email}
        password={password}
        onEmailChange={onEmailChange}
        onPasswordChange={onPasswordChange}
        emailError={emailError}
        passwordError={passwordError}
        passwordPlaceholder="Придумайте надёжный пароль"
        passwordHint="Пароль должен содержать не менее 8 знаков"
      />

      <Button variant="primary" size="form" onClick={onNext}>
        Далее
      </Button>

      <Link to={loginUrl} state={state} className={styles.loginLink}>
        Уже есть аккаунт? Войти
      </Link>
    </div>
  )
}
