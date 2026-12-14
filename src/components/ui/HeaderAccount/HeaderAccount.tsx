import { useEffect, useId, useRef, useState } from 'react'
import { HeaderAccountButton } from '@/components/ui/HeaderAccountButton'
import { HeaderAccountMenu } from '@/components/ui/HeaderAccountMenu'
import styles from './HeaderAccount.module.css'

export interface HeaderAccountProps {
  name: string
  avatarUrl?: string | null
  profileUrl?: string
  onLogout: () => void
}

export function HeaderAccount({ name, avatarUrl, profileUrl, onLogout }: HeaderAccountProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const handleClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        rootRef.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('click', handleClick, true)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('click', handleClick, true)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={rootRef} className={styles.account}>
      <HeaderAccountButton
        name={name}
        avatarUrl={avatarUrl}
        isOpen={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
        menuId={menuId}
      />
      {isOpen && (
        <div className={styles.dropdown}>
          <HeaderAccountMenu
            id={menuId}
            profileUrl={profileUrl}
            onProfileClick={closeMenu}
            onLogout={() => {
              closeMenu()
              onLogout()
            }}
          />
        </div>
      )}
    </div>
  )
}
