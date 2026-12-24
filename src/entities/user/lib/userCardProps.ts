import { User } from '../model/types'
import { formatLocation } from './userUtils'

export interface UserCardProps {
  id: string
  name: string
  avatarUrl: string | null
  location?: string
}



export const toUserCardProps = (user: User): UserCardProps => ({
  id: user.id,
  name: user.name,
  avatarUrl: user.avatarUrl,
  location: formatLocation(user.cityId, user.birthDate),
})
