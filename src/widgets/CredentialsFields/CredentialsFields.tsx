import styles from './CredentialsFields.module.css'
import googleIcon from '@/shared/assets/icons/Google.svg'
import appleIcon from '@/shared/assets/icons/Apple.svg'
import { Button } from '@/components/ui/Button/index'
import { Input } from '@/components/ui/Input/Input'
import { PasswordField } from '@/components/PasswordField/PasswordField'

interface CredentialsFieldsProps {
  email: string
  password: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  emailError?: string
  passwordError?: string
  emailLabel?: string
  emailPlaceholder?: string
  passwordLabel?: string
  passwordPlaceholder?: string
  passwordHint?: string
  disabled?: boolean
}

export const CredentialsFields = ({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  emailError,
  passwordError,
  emailLabel = 'Email',
  emailPlaceholder = 'Введите email',
  passwordLabel = 'Пароль',
  passwordPlaceholder = 'Введите пароль',
  passwordHint,
  disabled = false,
}: CredentialsFieldsProps) => {
  return (
    <div className={styles.container}>
      {/* Кнопки */}
      <Button variant="outline" size="form" disabled={disabled}>
        <img src={googleIcon} alt="Google" width={24} height={24} />
        Продолжить с Google
      </Button>
      <Button variant="outline" size="form" disabled={disabled}>
        <img src={appleIcon} alt="Apple" width={24} height={24} />
        Продолжить с Apple
      </Button>

      {/* Разделитель */}
      <div className={styles.divider}>или</div>

      {/* Поля ввода */}
      <div className={styles.inputs}>
        <Input
          type="email"
          label={emailLabel}
          placeholder={emailPlaceholder}
          value={email}
          onChange={onEmailChange}
          error={emailError}
          disabled={disabled}
        />

        <PasswordField
          label={passwordLabel}
          placeholder={passwordPlaceholder}
          value={password}
          onChange={onPasswordChange}
          error={passwordError}
          hint={passwordHint}
          disabled={disabled}
        />
      </div>
    </div>
  )
}
