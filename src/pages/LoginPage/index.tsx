// TODO: реализовать страницу LoginPage
import { useState } from 'react'
import { CredentialsFields } from '../../widgets/CredentialsFields/CredentialsFields'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  // Создаем состояние для полей
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (!value.includes('@')) {
      setEmailError('Введите корректный email')
    } else {
      setEmailError('')
    }
  }

  return (
    <main className={styles.pageContainer}>
      <div className={styles.card}>
        {/* Передаем пропсы в компонент */}
        <CredentialsFields
          email={email}
          password={password}
          onEmailChange={handleEmailChange}
          onPasswordChange={setPassword}
          emailError={emailError}
        />
      </div>
    </main>
  )
}
