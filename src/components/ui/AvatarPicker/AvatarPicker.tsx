import { useRef } from 'react'
import styles from './AvatarPicker.module.css'
import { Avatar } from '@/components/ui/Avatar'

interface AvatarPickerProps {
  image?: string | null
  variant?: 'registration' | 'profile'
  onChange: (file: File) => void
}

export const AvatarPicker = ({
    image,
    variant = 'registration',
    onChange,
  }: AvatarPickerProps) => {
  const isProfile = variant === 'profile'
  const fileInputRef = useRef<HTMLInputElement>(null)
  // Клик по кнопке открывает скрытый инпут
  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  // Когда пользователь выбрал файл
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onChange(file)
    }
    e.target.value = ''
  }

  return (
    <div className={isProfile ? `${styles.container} ${styles.profile}` : styles.container}>
      {/* Аватар (заглушка или картинка) */}
      <Avatar src={image} alt="Аватар" size={isProfile ? 'large' : 'medium'} />

      {/* Кнопка добавления */}
      <button
        type="button"
        className={styles.addButton}
        onClick={handleButtonClick}
        aria-label="Выбрать аватар"
      >
        <svg
          width={isProfile ? 24 : 16}
          height={isProfile ? 24 : 16}
          viewBox="0 0 16 16"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 8.5H4C3.72667 8.5 3.5 8.27333 3.5 8C3.5 7.72667 3.72667 7.5 4 7.5H12C12.2733 7.5 12.5 7.72667 12.5 8C12.5 8.27333 12.2733 8.5 12 8.5Z"
          />
          <path
            d="M8 12.5C7.72667 12.5 7.5 12.2733 7.5 12V4C7.5 3.72667 7.72667 3.5 8 3.5C8.27333 3.5 8.5 3.72667 8.5 4V12C8.5 12.2733 8.27333 12.5 8 12.5Z"
          />
        </svg>
      </button>

      {/* Скрытый инпут для выбора файла */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
        accept="image/*"
      />
    </div>
  )
}
