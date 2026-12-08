import styles from './CredentialsFields.module.css'
import googleIcon from '../../shared/assets/icons/Google.svg'
import appleIcon from '../../shared/assets/icons/Apple.svg'

// 1. Создаем интерфейс пропсов
interface CredentialsFieldsProps {
  email: string;
  password: string;
  
  // Обработчики
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  
  // Ошибки
  emailError?: string;
  passwordError?: string;

  // Настраиваемые тексты
  emailLabel?: string;
  emailPlaceholder?: string;
  passwordLabel?: string;
  passwordPlaceholder?: string;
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
}: CredentialsFieldsProps) => {
  return (
    <div className={styles.container}>
      {/* Кнопки */}
      <button className={styles.socialButton}>
        <img src={googleIcon} alt="Google" width={24} height={24} />
        Продолжить с Google
      </button>
      <button className={styles.socialButton}>
        <img src={appleIcon} alt="Apple" width={24} height={24} />
        Продолжить с Apple
      </button>

      {/* Разделитель */}
      <div className={styles.divider}>или</div>

      {/* Поля ввода */}
      <div className={styles.inputs}>
        <div className={styles.inputWrapper}>
          <label className={styles.inputLabel}>{emailLabel}</label>
          <input 
            type="email" 
            placeholder={emailPlaceholder} 
            className={styles.inputField} 
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
          />
          {emailError && <span className={styles.errorText}>{emailError}</span>}
        </div>

        <div className={styles.inputWrapper}>
          <label className={styles.inputLabel}>{passwordLabel}</label>
          {/* Пока заглушка, потом заменим на PasswordField */}
          <input 
            type="password" 
            placeholder={passwordPlaceholder} 
            className={styles.inputField} 
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
          />
          {passwordError && <span className={styles.errorText}>{passwordError}</span>}
        </div>
      </div>
    </div>
  )
}
