import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/components/ui/AuthLayout/AuthLayout'
import { AuthIllustration } from '@/components/ui/AuthIllustration/AuthIllustration'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/shared/lib/constants'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const navigate = useNavigate()

  const handleClose = () => {
    navigate(ROUTES.HOME)
  }

  const formPlaceholder = (
    <div className={styles.formPlaceholder}>
      <h1 className={styles.formTitle}>Вход</h1>

      <Button variant="outline" type="button">
        Продолжить с Google
      </Button>
      <Button variant="outline" type="button">
        Продолжить с Apple
      </Button>

      <div className={styles.divider}>или</div>

      <div className={styles.inputGroup}>
        <label htmlFor="login-email" className={styles.label}>
          Email
        </label>
        <input id="login-email" type="email" placeholder="Введите email" className={styles.input} />
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>Пароль</label>
        <input type="password" placeholder="Введите пароль" className={styles.input} />
      </div>

      <Button type="button" style={{ marginTop: '16px' }}>
        Войти
      </Button>
    </div>
  )

  const illustration = (
    <AuthIllustration
      title="Добро пожаловать в SkillSwap!"
      description="Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми"
    />
  )

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        {/* Заглушка логотипа */}
        <div className={styles.logoPlaceholder}>
          <div className={styles.logoIcon}>S</div>
          SkillSwap
        </div>

        <button className={styles.closeButton} onClick={handleClose} type="button">
          Закрыть{' '}
          <span className={styles.closeIcon} aria-hidden="true">
            ×
          </span>
        </button>
      </header>

      <main className={styles.content}>
        <AuthLayout leftContent={formPlaceholder} rightContent={illustration} />
      </main>
    </div>
// TODO: реализовать страницу LoginPage
import { useState } from 'react'
import { CredentialsFields } from '../../widgets/CredentialsFields/CredentialsFields'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  // Создаем состояние для полей
  // Тестовая реализация, в будущем будет использоваться форма с валидацией и отправкой данных на сервер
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
          passwordHint="Сюда текст подсказки"
        />
      </div>
    </main>
  )
}
