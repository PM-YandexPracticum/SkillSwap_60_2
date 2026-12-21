import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { CredentialsFields } from '@/widgets/CredentialsFields/CredentialsFields'
import styles from './LoginForm.module.css'

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => void | Promise<void>
  emailError?: string
  passwordError?: string
  error?: string
}

export function LoginForm({ onSubmit, emailError, passwordError, error }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    try {
      await onSubmit({ email, password })
    } catch {
      // ошибку показывает LoginPage через пропс error
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className={styles.form} aria-label="Вход" onSubmit={handleSubmit} noValidate>
      <div className={styles.credentials}>
        <CredentialsFields
          email={email}
          password={password}
          onEmailChange={(value) => {
            if (isSubmitting) return
            setEmail(value)
          }}
          onPasswordChange={(value) => {
            if (isSubmitting) return
            setPassword(value)
          }}
          emailError={emailError}
          passwordError={passwordError}
          disabled={isSubmitting}
        />
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>
      <Button
        className={styles.submit}
        variant="primary"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Вход…' : 'Войти'}
      </Button>
    </form>
  )
}
