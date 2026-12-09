import { useRef } from 'react'
import styles from './AvatarPicker.module.css'
import defaultavatar from '../../../shared/assets/images/default-avatar.svg';

interface AvatarPickerProps {
  image?: string
  onChange: (file: File) => void
}

export const AvatarPicker = ({ image, onChange }: AvatarPickerProps) => {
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
  }

  return (
    <div className={styles.container}>
      {/* Аватар (заглушка или картинка) */}
      <img
        src={image || defaultavatar}
        alt="Аватар"
        className={styles.avatar}
      />

      {/* Кнопка добавления */}
      <button
        type="button"
        className={styles.addButton}
        onClick={handleButtonClick}
        aria-label="Выбрать аватар"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 8.5H4C3.72667 8.5 3.5 8.27333 3.5 8C3.5 7.72667 3.72667 7.5 4 7.5H12C12.2733 7.5 12.5 7.72667 12.5 8C12.5 8.27333 12.2733 8.5 12 8.5Z"
            fill="white"
          />
          <path
            d="M8 12.5C7.72667 12.5 7.5 12.2733 7.5 12V4C7.5 3.72667 7.72667 3.5 8 3.5C8.27333 3.5 8.5 3.72667 8.5 4V12C8.5 12.2733 8.27333 12.5 8 12.5Z"
            fill="white"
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
