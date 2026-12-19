import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '@/widgets/Header/Header'
import { Footer } from '@/widgets/Footer'
import Button from '@/components/ui/Button'
import { FiltersPanel } from '@/widgets/FiltersPanel'
import { ActiveFiltersList, type ActiveFilter } from '@/components/ui/ActiveFiltersList'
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

// Дублирует подписи из SkillTypeRadio/GenderRadio, т.к. их OPTIONS не экспортируются
const SKILL_TYPE_LABELS: Record<Exclude<SkillTypeRadioValue, 'all'>, string> = {
  teach: 'Могу научить',
  learn: 'Хочу научиться',
}

const GENDER_LABELS: Record<Exclude<GenderRadioValue, 'all'>, string> = {
  male: 'Мужской',
  female: 'Женский',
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

  const activeFilters = useMemo<ActiveFilter[]>(() => {
    const list: ActiveFilter[] = []

    if (skillType !== 'all') {
      list.push({ id: 'skillType', label: SKILL_TYPE_LABELS[skillType] })
    }

    selectedSkillIds.forEach((id) => {
      const skill = subcategories.find((item) => item.id === id)
      if (skill) {
        list.push({ id: `skill:${id}`, label: skill.name })
      }
    })

    if (gender !== 'all') {
      list.push({ id: 'gender', label: GENDER_LABELS[gender] })
    }

    selectedCityIds.forEach((id) => {
      const city = cities.find((item) => item.id === id)
      if (city) {
        list.push({ id: `city:${id}`, label: city.name })
      }
    })

    return list
  }, [skillType, selectedSkillIds, gender, selectedCityIds])

  const handleDeleteActiveFilter = (id: ActiveFilter['id']) => {
    if (id === 'skillType') {
      setSkillType('all')
      return
    }
    if (id === 'gender') {
      setGender('all')
      return
    }
    if (id.startsWith('skill:')) {
      const skillId = id.slice('skill:'.length)
      setSelectedSkillIds((prev) => prev.filter((item) => item !== skillId))
      return
    }
    if (id.startsWith('city:')) {
      const cityId = id.slice('city:'.length)
      setSelectedCityIds((prev) => prev.filter((item) => item !== cityId))
    }
  }

  const filteredFavorites = useMemo(() => {
    return favorites.filter((card) => {
      const matchesSkillType =
        skillType === 'all' ||
        (skillType === 'teach' && card.teachSkills.length > 0) ||
        (skillType === 'learn' && card.learnSubcategories.length > 0)

      const allCardSkills = [...card.teachSkills, ...card.learnSubcategories]
      const matchesSkills =
        selectedSkillIds.length === 0 ||
        selectedSkillIds.every((id) => allCardSkills.some((s) => s.id === id))

      const matchesCity =
        selectedCityIds.length === 0 ||
        selectedCityIds.some((cityId) => {
          const city = cities.find((c) => c.id === cityId)
          return city ? card.location?.includes(city.name) : false
        })

      // gender пока нет в UserCardFullProps — если поля не будет, фильтр не сужает
      const matchesGender = gender === 'all'

      return matchesSkillType && matchesSkills && matchesCity && matchesGender
    })
  }, [favorites, skillType, selectedSkillIds, gender, selectedCityIds])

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

              {activeFilters.length > 0 && (
                <div className={styles.activeFiltersList}>
                  <ActiveFiltersList
                    filters={activeFilters}
                    onDelete={handleDeleteActiveFilter}
                  />
                </div>
              )}

              {favorites.length === 0 ? (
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
              ) : filteredFavorites.length === 0 ? (
                <div className={styles.emptyState}>
                  <p className={styles.emptyText}>Ничего не найдено по выбранным фильтрам</p>
                  <Button
                    type="button"
                    className={styles.catalogButton}
                    onClick={handleResetFilters}
                  >
                    Сбросить фильтры
                  </Button>
                </div>
              ) : (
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
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
