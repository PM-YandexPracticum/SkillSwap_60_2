import { useState } from 'react'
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
  onNext: () => void | Promise<void>
  loginUrl?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8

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

  const [localEmailError, setLocalEmailError] = useState<string>()
  const [localPasswordError, setLocalPasswordError] = useState<string>()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleNext = async () => {
    if (isSubmitting) return

    let hasError = false

    if (!EMAIL_RE.test(email.trim())) {
      setLocalEmailError('Некорректный email')
      hasError = true
    } else {
      setLocalEmailError(undefined)
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      setLocalPasswordError('Пароль должен содержать не менее 8 знаков')
      hasError = true
    } else {
      setLocalPasswordError(undefined)
    }

    if (hasError) return

    setIsSubmitting(true)
    try {
      await onNext()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={styles.container}>
      <CredentialsFields
        email={email}
        password={password}
        onEmailChange={(value) => {
          if (isSubmitting) return
          onEmailChange(value)
          setLocalEmailError(undefined)
        }}
        onPasswordChange={(value) => {
          if (isSubmitting) return
          onPasswordChange(value)
          setLocalPasswordError(undefined)
        }}
        emailError={emailError ?? localEmailError}
        passwordError={passwordError ?? localPasswordError}
        passwordPlaceholder="Придумайте надёжный пароль"
        passwordHint="Пароль должен содержать не менее 8 знаков"
        disabled={isSubmitting}
      />

      <Button
        variant="primary"
        size="form"
        onClick={handleNext}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Проверка…' : 'Далее'}
      </Button>

      <Link to={loginUrl} state={state} className={styles.loginLink}>
        Уже есть аккаунт? Войти
      </Link>
    </div>
  )
}
