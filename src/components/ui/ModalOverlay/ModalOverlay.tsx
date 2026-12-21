import type { ReactNode, MouseEvent } from 'react'
import styles from './ModalOverlay.module.css'

export interface ModalOverlayProps {
  onClose: () => void
  className?: string
  children: ReactNode
}

export const ModalOverlay = ({ onClose, className, children }: ModalOverlayProps) => {
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className={[styles.overlay, className].filter(Boolean).join(' ')} onClick={handleClick}>
      {children}
    </div>
  )
}
