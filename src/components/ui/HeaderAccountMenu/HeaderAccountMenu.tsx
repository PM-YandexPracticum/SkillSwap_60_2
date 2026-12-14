import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'
import styles from './HeaderAccountMenu.module.css'

export interface HeaderAccountMenuProps {
  profileUrl?: string
  onLogout: () => void
  onProfileClick?: () => void
  id?: string
}

export function HeaderAccountMenu({
  profileUrl = ROUTES.PROFILE, onLogout, onProfileClick, id,
}: HeaderAccountMenuProps) {
  return (
    <nav id={id} className={styles.menu} aria-label="Меню аккаунта">
      <Link to={profileUrl} className={styles.item} onClick={onProfileClick}>
        Личный кабинет
      </Link>
      <button type="button" className={styles.item} onClick={onLogout}>
        Выйти из аккаунта
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8.867 22.000L8.994 22.000C13.317 22.000 15.401 20.296 15.761 16.479C15.800 16.080 15.508 15.720 15.099 15.681C14.709 15.642 14.339 15.944 14.300 16.343C14.018 19.400 12.577 20.539 8.984 20.539L8.857 20.539C4.894 20.539 3.492 19.137 3.492 15.174L3.492 8.826C3.492 4.863 4.894 3.461 8.857 3.461L8.984 3.461C12.596 3.461 14.037 4.619 14.300 7.735C14.349 8.134 14.690 8.436 15.099 8.397C15.508 8.368 15.800 8.008 15.771 7.609C15.440 3.733 13.346 2.000 8.994 2.000L8.867 2.000C4.086 2.000 2.041 4.045 2.041 8.826L2.041 15.174C2.041 19.955 4.086 22.000 8.867 22.000Z" />
          <path d="M9.101 12.730L20.181 12.730C20.581 12.730 20.912 12.399 20.912 12.000C20.912 11.601 20.581 11.270 20.181 11.270L9.101 11.270C8.701 11.270 8.370 11.601 8.370 12.000C8.370 12.399 8.701 12.730 9.101 12.730Z" />
          <path d="M18.010 15.992C18.195 15.992 18.380 15.924 18.526 15.778L21.788 12.516C22.071 12.234 22.071 11.766 21.788 11.484L18.526 8.222C18.244 7.940 17.777 7.940 17.494 8.222C17.212 8.504 17.212 8.972 17.494 9.254L20.240 12.000L17.494 14.746C17.212 15.028 17.212 15.496 17.494 15.778C17.630 15.924 17.825 15.992 18.010 15.992Z" />
        </svg>
      </button>
    </nav>
  )
}
