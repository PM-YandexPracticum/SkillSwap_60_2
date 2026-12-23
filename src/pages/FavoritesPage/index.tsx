import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppHeader } from '@/widgets/Header/AppHeader'
import { Footer } from '@/widgets/Footer'
import Button from '@/components/ui/Button'
import { FiltersPanel } from '@/widgets/FiltersPanel'
import { ActiveFiltersList, type ActiveFilter } from '@/components/ui/ActiveFiltersList'
import { Section } from '@/components/ui/Section'
import { UserCardFull } from '@/components/UserCardFull'
import { cities } from '@/entities/city'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { ROUTES } from '@/shared/lib/constants'
import type { UserCardFullProps } from '@/components/UserCardFull/types'
import type { GenderRadioValue } from '@/components/ui/GenderRadio'
import type { SkillTypeRadioValue } from '@/components/ui/SkillTypeRadio'
import { useAppSelector } from '@/store/hooks'
import { selectCurrentUser } from '@/store/slices/authSlice/authSlice'
import { selectFavoriteUsers } from '@/store/slices/favoritesSlice/selectors'
import { selectSkills } from '@/store/slices/skillsSlice'
import { toUserCardProps } from '@/entities/user/lib/userCardProps'
import type { SkillTagItem } from '@/components/UserCardFull/types'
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
  const navigate = useNavigate()
  const currentUserId = useAppSelector((state) => selectCurrentUser(state)?.id)
  const favoriteUsers = useAppSelector((state) =>
    currentUserId ? selectFavoriteUsers(state, currentUserId) : [],
  )
  const skills = useAppSelector(selectSkills)

  const reduxFavorites = useMemo<readonly UserCardFullProps[]>(() => {
    const skillsByAuthor = new Map<string, SkillTagItem[]>()

    for (const skill of skills) {
      const subcategory = subcategories.find((item) => item.id === skill.subcategoryId)
      if (!subcategory) continue

      const items = skillsByAuthor.get(skill.authorId) ?? []
      items.push({
        id: skill.id,
        name: subcategory.name,
        categoryId: subcategory.categoryId,
      })
      skillsByAuthor.set(skill.authorId, items)
    }

    return favoriteUsers.map((user) => {
      const learnSubcategories = (user.learningSubcategoryIds ?? [])
        .map((id) => subcategories.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
        .map((item) => ({
          id: item.id,
          name: item.name,
          categoryId: item.categoryId,
        }))

      return {
        ...toUserCardProps(user),
        teachSkills: skillsByAuthor.get(user.id) ?? [],
        learnSubcategories,
      }
    })
  }, [favoriteUsers, skills])

  const favorites = favoritesProp ?? reduxFavorites

  const [skillType, setSkillType] = useState<SkillTypeRadioValue>('all')
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([])
  const [gender, setGender] = useState<GenderRadioValue>('all')
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>([])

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
      <AppHeader />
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
