import { AlertItem } from '@/components/ui/AlertItem'
import ideaIcon from '@/shared/assets/icons/idea.svg'

export interface NotificationData {
  id: string
  userId: string
  title: string
  description?: string
  date?: string
  isRead: boolean
}

export interface NotificationItemProps {
  notification: NotificationData
  onRead: (id: string) => void
  onNavigate: (userId: string) => void
}

export function NotificationItem({ notification, onRead, onNavigate }: NotificationItemProps) {
  const { id, userId, title, description, date, isRead } = notification

  return (
    <AlertItem
      icon={<img src={ideaIcon} alt="" />}
      title={title}
      description={description}
      date={date}
      action={isRead ? undefined : {
        userId,
        onClick: (targetUserId) => {
          onRead(id)
          onNavigate(targetUserId)
        },
      }}
    />
  )
}
