import type { ReactNode, MouseEvent } from 'react'
import styles from './ModalOverlay.module.css'

export interface ModalOverlayProps {
  onClose: () => void
  children: ReactNode
}

export const ModalOverlay = ({ onClose, children }: ModalOverlayProps) => {
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className={styles.overlay} onClick={handleClick}>
      {children}
    </div>
  )
}
