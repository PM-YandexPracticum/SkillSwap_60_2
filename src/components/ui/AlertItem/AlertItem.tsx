import type { ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { IconButton } from '@/components/ui/iconbutton'
import crossIcon from '@/shared/assets/icons/cross.svg'
import styles from './AlertItem.module.css'

export interface AlertItemProps {
  icon: ReactNode
  title: string
  description?: string
  date?: string
  variant?: 'notification' | 'toast'
  action?: { userId: string; onClick: (userId: string) => void; label?: string }
  onClose?: () => void
}

export function AlertItem({
  icon, title, description, date, variant = 'notification', action, onClose,
}: AlertItemProps) {
  return (
    <div className={variant === 'toast' ? `${styles.item} ${styles.toast}` : styles.item}>
      <div className={styles.row}>
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
        <div className={styles.text} role={variant === 'toast' ? 'status' : undefined}>
          <p className={styles.title}>{title}</p>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {date && <span className={styles.date}>{date}</span>}
        {onClose && (
          <IconButton
            icon={<img src={crossIcon} alt="" />}
            ariaLabel="Закрыть уведомление"
            onClick={onClose}
          />
        )}
      </div>
      {action && (
        <Button className={styles.action} onClick={() => action.onClick(action.userId)}>
          {action.label ?? 'Перейти'}
        </Button>
      )}
    </div>
  )
}
