import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ModalOverlay } from '../ModalOverlay/ModalOverlay'
import styles from './Modal.module.css'

export interface ModalProps {
  onClose: () => void
  className?: string
  overlayClassName?: string
  title?: string
  subtitle?: string
  children?: ReactNode
  footer?: ReactNode
}

export const Modal = (props: ModalProps) => {
  const { onClose, title, subtitle, children, footer, className, overlayClassName } = props

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [onClose])

  return createPortal(
    <ModalOverlay onClose={onClose} className={overlayClassName}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={[styles.modal, className].filter(Boolean).join(' ')}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || subtitle) && (
          <div className={styles.header}>
            {title && <h2 className={styles.title}>{title}</h2>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        )}

        <div className={styles.content}>{children}</div>

        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </ModalOverlay>,
    document.body,
  )
}
