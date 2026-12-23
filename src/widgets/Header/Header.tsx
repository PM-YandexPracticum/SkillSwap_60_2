import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button/index'
import { Logo } from '@/components/ui/Logo/Logo'
import { SkillsDropdown } from '@/components/SkillsDropdown/SkillsDropdown'
import { IconButton } from '@/components/ui/iconbutton'
import { SearchInput } from '@/components/ui/searchInput/searchInput'
import { HeaderAccount, type HeaderAccountProps } from '@/components/ui/HeaderAccount'
import { SkillsDirectory } from '../SkillsDirectory/ui/SkillsDirectory'
import { ROUTES } from '@/shared/lib/constants'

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
  onLogout?: () => void
  onLogin?: () => void
  onSearch?: (query: string) => void
}

export const Header = ({ currentUser, onLogout, onLogin, onSearch }: HeaderProps) => {
  const [isSkillsOpen, setIsSkillsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const isFavoritesPage = location.pathname === ROUTES.FAVORITES

  const [searchQuery, setSearchQuery] = useState(
    isFavoritesPage ? searchParams.get('q') ?? '' : '',
  )

  // Синхронизация поля с URL при переходах/изменении параметров на странице избранного
  useEffect(() => {
    if (isFavoritesPage) {
      setSearchQuery(searchParams.get('q') ?? '')
    } else {
      setSearchQuery('')
    }
  }, [isFavoritesPage, searchParams])

  // Дебаунс: на странице избранного пишем q в URL, иначе вызываем onSearch
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isFavoritesPage) {
        const next = new URLSearchParams(searchParams)
        if (searchQuery.trim()) {
          next.set('q', searchQuery.trim())
        } else {
          next.delete('q')
        }
        setSearchParams(next, { replace: true })
      } else if (onSearch) {
        onSearch(searchQuery.trim())
      }
    }, 300)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, isFavoritesPage])

  const openAuth = (path: string) => navigate(path, { state: { from: location } })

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
            onSearch={(query) => {
              if (isFavoritesPage) {
                const next = new URLSearchParams(searchParams)
                if (query.trim()) {
                  next.set('q', query.trim())
                } else {
                  next.delete('q')
                }
                setSearchParams(next, { replace: true })
              } else {
                onSearch?.(query)
              }
            }}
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
              <IconButton
                icon={<img src={notification} alt="" className={styles.actionIcon} />}
                ariaLabel="Уведомления"
                variant="ghost"
                size="medium"
              />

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
