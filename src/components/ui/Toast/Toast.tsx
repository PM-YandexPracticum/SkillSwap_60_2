import { AlertItem } from '@/components/ui/AlertItem'
import ideaIcon from '@/shared/assets/icons/idea.svg'

export interface ToastProps {
  title: string
  userId: string
  onNavigate: (userId: string) => void
  onClose: () => void
}

export function Toast({ title, userId, onNavigate, onClose }: ToastProps) {
  return (
    <AlertItem
      variant="toast"
      icon={<img src={ideaIcon} alt="" />}
      title={title}
      action={{ onClick: () => onNavigate(userId) }}
      onClose={onClose}
    />
  )
}
