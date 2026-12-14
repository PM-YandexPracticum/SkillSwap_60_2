import { Link } from 'react-router-dom'
import { CredentialsFields } from '@/widgets/CredentialsFields/CredentialsFields'
import { Button } from '@/components/ui/Button'
import styles from './RegisterCredentialsStep.module.css'

interface RegisterCredentialsStepProps {
  email: string
  password: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  emailError?: string
  passwordError?: string
  onNext: () => void
}

export const RegisterCredentialsStep = ({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  emailError,
  passwordError,
  onNext,
}: RegisterCredentialsStepProps) => {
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

      <Button variant="primary" onClick={onNext}>
        Далее
      </Button>

      <Link to="/login" className={styles.loginLink}>
        Уже есть аккаунт? Войти
      </Link>
    </div>
  )
}
