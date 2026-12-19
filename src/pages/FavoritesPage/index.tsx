import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '@/widgets/Header/Header'
import { Footer } from '@/widgets/Footer'
import Button from '@/components/ui/Button'
import { FiltersPanel } from '@/widgets/FiltersPanel'
import { Section } from '@/components/ui/Section'
import { UserCardFull } from '@/components/UserCardFull'
import { getAuthUser, clearAuthUser } from '@/features/auth/model/authUtils'
import { fetchUserById } from '@/entities/user'
import { cities } from '@/entities/city'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { ROUTES } from '@/shared/lib/constants'
import type { User } from '@/shared/types'
import type { UserCardFullProps } from '@/components/UserCardFull/types'
import type { GenderRadioValue } from '@/components/ui/GenderRadio'
import type { SkillTypeRadioValue } from '@/components/ui/SkillTypeRadio'
import { favoriteCardsMock } from './mock'
import styles from './FavoritesPage.module.css'

export interface FavoritesPageProps {
  /** Список избранных карточек. Если не передан — используется мок. */
  favorites?: readonly UserCardFullProps[]
}

export default function FavoritesPage({ favorites: favoritesProp }: FavoritesPageProps = {}) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const navigate = useNavigate()

  const favorites = favoritesProp ?? favoriteCardsMock

  const [skillType, setSkillType] = useState<SkillTypeRadioValue>('all')
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([])
  const [gender, setGender] = useState<GenderRadioValue>('all')
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>([])

  useEffect(() => {
    const authUser = getAuthUser()
    if (!authUser) {
      setCurrentUser(null)
      return
    }

    fetchUserById(authUser.id)
      .then((user) => setCurrentUser(user ?? null))
      .catch(() => setCurrentUser(null))
  }, [])

  const handleLogout = () => {
    clearAuthUser()
    setCurrentUser(null)
  }

  const handleToggleSkill = (id: string) => {
    setSelectedSkillIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleToggleCity = (id: string) => {
    setSelectedCityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleResetFilters = () => {
    setSkillType('all')
    setSelectedSkillIds([])
    setGender('all')
    setSelectedCityIds([])
  }

  const filteredFavorites = favorites

  return (
    <>
      <Header currentUser={currentUser} onLogout={handleLogout} />
      <main className={styles.favoritesPage}>
        <div className={styles.container}>
          <div className={styles.favoritesPageWrapper}>
            <aside className={styles.filtersBlock}>
              <FiltersPanel
                skillType={skillType}
                onSkillTypeChange={setSkillType}
                categories={categories}
                subcategories={subcategories}
                selectedSkillIds={selectedSkillIds}
                onToggleSkill={handleToggleSkill}
                gender={gender}
                onGenderChange={setGender}
                cities={cities}
                selectedCityIds={selectedCityIds}
                onToggleCity={handleToggleCity}
                onReset={handleResetFilters}
              />
            </aside>
            <div className={styles.mainContent}>
              <h1 className={styles.visuallyHidden}>Избранное</h1>

              {filteredFavorites.length > 0 ? (
                <Section title="Избранное">
                  <div className={styles.cardsGrid}>
                    {filteredFavorites.map((card) => (
                      <UserCardFull
                        key={card.id}
                        {...card}
                        onDetailsClick={(id) => navigate(`/skill/${id}`)}
                      />
                    ))}
                  </div>
                </Section>
              ) : (
                <div className={styles.emptyState}>
                  <p className={styles.emptyText}>В избранном пока ничего нет</p>
                  <Button
                    type="button"
                    className={styles.catalogButton}
                    onClick={() => navigate(ROUTES.HOME)}
                  >
                    Вернуться в каталог
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
