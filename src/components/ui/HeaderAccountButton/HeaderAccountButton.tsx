import { Avatar } from '@/components/ui/Avatar'
import styles from './HeaderAccountButton.module.css'

export interface HeaderAccountButtonProps {
  name: string
  avatarUrl?: string | null
  isOpen: boolean
  onClick: () => void
  menuId?: string
}

export function HeaderAccountButton({
  name, avatarUrl, isOpen, onClick, menuId,
}: HeaderAccountButtonProps) {
  return (
    <button
      className={styles.button}
      type="button"
      aria-expanded={isOpen}
      aria-controls={isOpen ? menuId : undefined}
      onClick={onClick}
    >
      <span>{name}</span>
      <Avatar src={avatarUrl} alt="" size="small" />
    </button>
  )
}
