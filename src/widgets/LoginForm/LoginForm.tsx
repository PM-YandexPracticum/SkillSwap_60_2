import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { CredentialsFields } from '@/widgets/CredentialsFields/CredentialsFields'
import styles from './LoginForm.module.css'

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => void
  emailError?: string
  passwordError?: string
  error?: string
}

export function LoginForm({ onSubmit, emailError, passwordError, error }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit({ email, password })
  }

  return (
    <form className={styles.form} aria-label="Вход" onSubmit={handleSubmit} noValidate>
      <div className={styles.credentials}>
        <CredentialsFields
          email={email}
          password={password}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          emailError={emailError}
          passwordError={passwordError}
        />
        {error && <p className={styles.error} role="alert">{error}</p>}
      </div>
      <Button className={styles.submit} variant="primary" type="submit">
        Войти
      </Button>
    </form>
  )
}
