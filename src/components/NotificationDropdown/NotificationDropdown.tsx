import { useEffect, useRef } from 'react'
import { NotificationItem, type NotificationData } from '@/components/ui/NotificationItem'
import styles from './NotificationDropdown.module.css'

export interface NotificationDropdownProps {
  notifications: readonly NotificationData[]
  onRead: (id: string) => void
  onNavigate: (skillId: string) => void
  onReadAll: () => void
  onClear: () => void
  onClose: () => void
}

export function NotificationDropdown({
  notifications,
  onRead,
  onNavigate,
  onReadAll,
  onClear,
  onClose,
}: NotificationDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const sections = [
    { title: 'Новые уведомления', label: 'Прочитать все', isRead: false, action: onReadAll },
    { title: 'Просмотренные', label: 'Очистить', isRead: true, action: onClear },
  ]

  return (
    <div className={styles.dropdown} ref={dropdownRef}>
      {sections.map(({ title, label, isRead, action }) => {
        const items = notifications.filter((item) => item.isRead === isRead)
        return (
          <section key={title} aria-label={title} className={styles.section}>
            <div className={styles.heading}>
              <h2>{title}</h2>
              <button type="button" className={styles.control} onClick={action}>
                {label}
              </button>
            </div>
            {items.length ? (
              <ul className={styles.list}>
                {items.map((notification) => (
                  <li key={notification.id}>
                    <NotificationItem
                      notification={notification}
                      onRead={onRead}
                      onNavigate={onNavigate}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.empty}>Нет уведомлений</p>
            )}
          </section>
        )
      })}
    </div>
  )
}
