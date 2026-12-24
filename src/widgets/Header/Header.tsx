import { useEffect, useState, useCallback } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button/index'
import { Logo } from '@/components/ui/Logo/Logo'
import { SkillsDropdown } from '@/components/SkillsDropdown/SkillsDropdown'
import { IconButton } from '@/components/ui/iconbutton'
import { SearchInput } from '@/components/ui/searchInput/searchInput'
import { HeaderAccount, type HeaderAccountProps } from '@/components/ui/HeaderAccount'
import { SkillsDirectory } from '../SkillsDirectory/ui/SkillsDirectory'
import { ROUTES } from '@/shared/lib/constants'
import { NotificationDropdown } from '@/components/NotificationDropdown'
import type { NotificationData } from '@/components/ui/NotificationItem'
import type { Notification } from '@/store/slices/notificationsSlice'
import { formatNotificationDate } from '@/shared/lib/helpers'

import chevronDown from '@/shared/assets/icons/chevron-down.svg'
import chevronUp from '@/shared/assets/icons/chevron-up.svg'
import moonIcon from '@/shared/assets/icons/moon.svg'
import sunIcon from '@/shared/assets/icons/sun.svg'
import notification from '@/shared/assets/icons/notification.svg'
import like from '@/shared/assets/icons/like.svg'
import likeActive from '@/shared/assets/icons/likeActive.svg'

import styles from './Header.module.css'

interface HeaderProps {
  currentUser: Pick<HeaderAccountProps, 'name' | 'avatarUrl'> | null
  notifications?: readonly Notification[]
  unreadCount?: number
  onLogout?: () => void
  onLogin?: () => void
  onSearch?: (query: string) => void
  onReadNotification?: (id: string) => void
  onReadAllNotifications?: () => void
  onClearNotifications?: () => void
}

export const Header = ({
  currentUser,
  notifications = [],
  unreadCount = 0,
  onLogout,
  onLogin,
  onSearch,
  onReadNotification,
  onReadAllNotifications,
  onClearNotifications,
}: HeaderProps) => {
  const [isSkillsOpen, setIsSkillsOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const isFavoritesPage = location.pathname === ROUTES.FAVORITES

  const queryFromUrl = isFavoritesPage ? searchParams.get('q') ?? '' : ''
  const [searchQuery, setSearchQuery] = useState(queryFromUrl)

  useEffect(() => {
    setSearchQuery(queryFromUrl)
  }, [isFavoritesPage, queryFromUrl])

  const applyFavoritesSearch = useCallback((value: string) => {
    const query = value.trim()
    if (query === queryFromUrl) return

    setSearchParams((current) => {
      const next = new URLSearchParams(current)

      if (query) {
        next.set('q', query)
      } else {
        next.delete('q')
      }

      return next
    }, { replace: true })
  }, [queryFromUrl, setSearchParams])

  useEffect(() => {
    if (!isFavoritesPage || searchQuery.trim() === queryFromUrl) return

    const timer = setTimeout(() => applyFavoritesSearch(searchQuery), 300)
    return () => clearTimeout(timer)
  }, [isFavoritesPage, searchQuery, queryFromUrl, applyFavoritesSearch])

  const openAuth = (path: string) => navigate(path, { state: { from: location } })
  const notificationData: NotificationData[] = notifications.map((item) => ({
    id: item.id,
    userId: item.userId,
    title: item.message,
    date: formatNotificationDate(item.createdAt),
    isRead: item.isRead,
    skillId: item.skillId,
  }))

  const handleToggleSkills = () => setIsSkillsOpen((v) => !v)
  const handleCloseSkills = () => setIsSkillsOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Logo />

        <nav className={styles.nav}>
          <Link to={ROUTES.ABOUT} className={styles.navLink}>
            О проекте
          </Link>

          <div className={styles.buttonSkills}>
            <button
              type="button"
              className={styles.navLink}
              onClick={handleToggleSkills}
              onMouseDown={(e) => e.stopPropagation()}
              aria-expanded={isSkillsOpen}
              aria-haspopup="true"
            >
              <span>Все навыки</span>
              <img src={isSkillsOpen ? chevronUp : chevronDown} alt="" className={styles.chevron} />
            </button>

            {isSkillsOpen && (
              <div className={styles.skillDropdown}>
                <SkillsDropdown onClose={handleCloseSkills}>
                  <SkillsDirectory variant="dropdown" />
                </SkillsDropdown>
              </div>
            )}
          </div>
        </nav>

        <div className={styles.search}>
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={isFavoritesPage ? applyFavoritesSearch : onSearch}
          />
        </div>

        <div className={styles.actions}>
          <IconButton
            icon={<img src={isDark ? sunIcon : moonIcon} alt="" className={styles.themeIcon} />}
            ariaLabel={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
            variant="ghost"
            size="medium"
            active={isDark}
            onClick={() => setIsDark((v) => !v)}
          />

          {currentUser ? (
            <>
              <div className={styles.notificationWrapper}>
                <IconButton
                  icon={<img src={notification} alt="" className={styles.actionIcon} />}
                  ariaLabel="Уведомления"
                  variant="ghost"
                  size="medium"
                  onClick={() => setIsNotificationsOpen((value) => !value)}
                />
                {unreadCount > 0 && <span className={styles.notificationDot} />}
                {isNotificationsOpen && (
                  <div className={styles.notificationDropdown}>
                    <NotificationDropdown
                      notifications={notificationData}
                      onRead={(id) => onReadNotification?.(id)}
                      onNavigate={(skillId) => {
                        setIsNotificationsOpen(false)
                        navigate(ROUTES.SKILL.replace(':id', () => skillId))
                      }}
                      onReadAll={() => onReadAllNotifications?.()}
                      onClear={() => onClearNotifications?.()}
                    />
                  </div>
                )}
              </div>

              <IconButton
                icon={
                  <img
                    src={isFavoritesPage ? likeActive : like}
                    alt=""
                    className={styles.actionIcon}
                  />
                }
                ariaLabel="Избранное"
                variant="ghost"
                size="medium"
                active={isFavoritesPage}
                onClick={() => navigate(ROUTES.FAVORITES)}
              />

              <HeaderAccount
                name={currentUser.name}
                avatarUrl={currentUser.avatarUrl}
                profileUrl={ROUTES.PROFILE}
                onLogout={() => onLogout?.()}
              />
            </>
          ) : (
            <>
              <Button className={styles.loginBtn} onClick={onLogin ?? (() => openAuth(ROUTES.LOGIN))}>
                Войти
              </Button>
              <Button className={styles.registerBtn} onClick={() => openAuth(ROUTES.REGISTER)}>
                Зарегистрироваться
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
