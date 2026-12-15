import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import styles from './ProfileNavItem.module.css'

interface ProfileNavItemProps {
  icon: ReactNode
  text: string
  to: string
  isActive?: boolean
}

export const ProfileNavItem = ({
  icon,
  text,
  to,
  isActive = false,
}: ProfileNavItemProps) => {
  return (
    <Link
      to={to}
      className={`${styles.item} ${isActive ? styles.active : ''}`}
      aria-current={isActive ? 'page' : undefined}
    >
      <span className={styles.icon}>{icon}</span>
      <span className={styles.text}>{text}</span>
    </Link>
  )
}