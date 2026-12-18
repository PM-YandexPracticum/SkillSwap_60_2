import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button/index'
import { Logo } from '@/components/ui/Logo/Logo'
import { SkillsDropdown } from '@/components/SkillsDropdown/SkillsDropdown'
import { IconButton } from '@/components/ui/iconbutton'
import { SearchInput } from '@/components/ui/searchInput/searchInput'
import { HeaderAccount } from '@/components/ui/HeaderAccount'
import type { User } from '@/shared/types'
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
  currentUser: User | null
  onLogout?: () => void
  onLogin?: () => void
  onSearch?: (query: string) => void
}

export const Header = ({ currentUser, onLogout, onLogin, onSearch }: HeaderProps) => {
  const [isSkillsOpen, setIsSkillsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const location = useLocation()
  const navigate = useNavigate()
  const isFavoritesPage = location.pathname === '/favorites'

  const handleToggleSkills = () => setIsSkillsOpen((v) => !v)
  const handleCloseSkills = () => setIsSkillsOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Logo />

        <nav className={styles.nav}>
          <a href="/about" className={styles.navLink}>
            О проекте
          </a>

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
                  <SkillsDirectory variant="dropdown"/>
                </SkillsDropdown>
              </div>
            )}
          </div>
        </nav>

        <div className={styles.search}>
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={onSearch}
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
                onClick={() => navigate('/favorites')}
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
              <Button className={styles.loginBtn} onClick={onLogin ?? (() => navigate(ROUTES.LOGIN))}>
                Войти
              </Button>
              <Button className={styles.registerBtn} onClick={() => navigate(ROUTES.REGISTER)}>
                Зарегистрироваться
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
