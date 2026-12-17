import type { ReactNode } from 'react'
import styles from './AuthLayout.module.css'

export interface AuthLayoutProps {
  leftContent: ReactNode
  rightContent: ReactNode
}

export const AuthLayout = ({ leftContent, rightContent }: AuthLayoutProps) => {
  return (
    <div className={styles.layout}>
      <div className={styles.column}>{leftContent}</div>
      <div className={styles.column}>{rightContent}</div>
    </div>
  )
}
