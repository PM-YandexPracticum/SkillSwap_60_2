import { useState } from 'react'
import defaultAvatar from '@/shared/assets/images/default-avatar.svg'
import styles from './Avatar.module.css'

export interface AvatarProps {
  src?: string | null
  alt?: string
  size?: 'small' | 'medium' | 'large'
}

function AvatarImage({ src, alt = 'Аватар пользователя', size = 'small' }: AvatarProps) {
  const [failed, setFailed] = useState(false)
  const image = !failed && src ? src : defaultAvatar

  return (
    <img
      className={`${styles.avatar} ${styles[size]}`}
      src={image}
      alt={alt}
      onError={() => setFailed(true)}
    />
  )
}

export function Avatar({ src, ...props }: AvatarProps) {
  const imageSrc = src?.trim() || undefined
  return <AvatarImage key={imageSrc} src={imageSrc} {...props} />
}
