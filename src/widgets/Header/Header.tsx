import { useState } from 'react'
import { Button } from '@/components/ui/Button/index'
import { Logo } from '@/components/ui/Logo/Logo'
import { SkillsDropdown } from '@/components/SkillsDropdown/SkillsDropdown'
import { IconButton } from '@/components/ui/iconbutton'
import chevronDown from '@/shared/assets/icons/chevron-down.svg'
import chevronUp from '@/shared/assets/icons/chevron-up.svg'
import moonIcon from '@/shared/assets/icons/moon.svg'
import sunIcon from '@/shared/assets/icons/sun.svg'
import { SkillsDirectory } from '../SkillsDirectory/ui/SkillsDirectory'


import styles from './Header.module.css'

export const Header = () => {
  const [isSkillsOpen, setIsSkillsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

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
              <img
                src={isSkillsOpen ? chevronUp : chevronDown}
                alt={isSkillsOpen ? 'Открыть меню навыков' : 'Закрыть меню навыков'}
                className={styles.chevron}
              />
            </button>

            {isSkillsOpen && (
              <div className={styles.skillDropdown}>
                <SkillsDropdown onClose={handleCloseSkills}>
                  <SkillsDirectory />
                </SkillsDropdown>
              </div>
            )}
          </div>
        </nav>

       <div className={styles.search}>
          {/* <img src={searchIcon} alt="" className={styles.searchIcon} /> */}
          <input
            type="search"
            placeholder="Искать навык"
            className={styles.searchInput}
            aria-label="Искать навык"
            // value={query}
            // onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className={styles.actions}>
          <IconButton
            icon={
                <img
                src={isDark ? sunIcon : moonIcon}
                alt=""
                className={styles.themeIcon}
              />
            }
            ariaLabel={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
            variant="ghost"
            size="medium"
            active={isDark}
            onClick={() => setIsDark((v) => !v)}
          />
          </div>

          <div className={styles.actions}>
            <Button className={styles.loginBtn}>Войти</Button>
            <Button className={styles.registerBtn}>Зарегистрироваться</Button>
          </div>
      </div>
    </header>
  )
}
