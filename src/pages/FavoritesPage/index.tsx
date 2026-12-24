import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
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
import type { RootState } from '@/store'
import { selectLikesCount } from '@/store/slices/favoritesSlice/selectors'
import { selectUserById } from '@/store/slices/usersSlice/usersSlice'
import { useAppSelector } from '@/store/hooks'
import { selectCurrentUser } from '@/store/slices/authSlice/authSlice'
import { selectFavoriteUsers } from '@/store/slices/favoritesSlice/selectors'
import { selectSkills } from '@/store/slices/skillsSlice'
import { toUserCardProps } from '@/entities/user/lib/userCardProps'
import type { SkillTagItem } from '@/entities/categories/model/types'
import styles from './FavoritesPage.module.css'

export interface FavoritesPageProps {
  /** Список избранных карточек. Если не передан — используется мок. */
  favorites?: readonly UserCardFullProps[]
}

const SKILL_TYPE_LABELS: Record<Exclude<SkillTypeRadioValue, 'all'>, string> = {
  teach: 'Могу научить',
  learn: 'Хочу научиться',
}

const GENDER_LABELS: Record<Exclude<GenderRadioValue, 'all'>, string> = {
  male: 'Мужской',
  female: 'Женский',
}

type SortValue = 'new' | 'old' | 'popular'

const SORT_OPTIONS: readonly { value: SortValue; label: string }[] = [
  { value: 'new', label: 'Сначала новые' },
  { value: 'old', label: 'Сначала старые' },
  { value: 'popular', label: 'Сначала популярные' },
]

export default function FavoritesPage({ favorites: favoritesProp }: FavoritesPageProps = {}) {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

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
        name: skill.title,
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
        gender: user.gender,
        teachSkills: skillsByAuthor.get(user.id) ?? [],
        learnSubcategories,
      }
    })
  }, [favoriteUsers, skills])

  const source = favoritesProp ?? reduxFavorites

  const skillType = (searchParams.get('skillType') as SkillTypeRadioValue) || 'all'
  const gender = (searchParams.get('gender') as GenderRadioValue) || 'all'
  const selectedSkillIds = searchParams.getAll('skill')
  const selectedCityIds = searchParams.getAll('city')
  const sort = (searchParams.get('sort') as SortValue) || 'new'
  const searchQuery = searchParams.get('q') ?? ''

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value && value !== 'all') {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    setSearchParams(next, { replace: true })
  }

  const handleToggleSkills = (ids: readonly string[]) => {
    const next = new URLSearchParams(searchParams)
    const selected = new Set(next.getAll('skill'))

    ids.forEach((id) => {
      if (selected.has(id)) {
        selected.delete(id)
      } else {
        selected.add(id)
      }
    })

    next.delete('skill')
    selected.forEach((id) => next.append('skill', id))
    setSearchParams(next, { replace: true })
  }

  const handleToggleCity = (id: string) => {
    const next = new URLSearchParams(searchParams)
    const current = next.getAll('city')
    next.delete('city')
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]
    updated.forEach((item) => next.append('city', item))
    setSearchParams(next, { replace: true })
  }

  const handleResetFilters = () => {
    setSearchParams({}, { replace: true })
  }

  const handleDeleteActiveFilter = (id: ActiveFilter['id']) => {
    const next = new URLSearchParams(searchParams)
    if (id === 'skillType') {
      next.delete('skillType')
    } else if (id === 'gender') {
      next.delete('gender')
    } else if (id.startsWith('skill:')) {
      const skillId = id.slice('skill:'.length)
      const current = next.getAll('skill').filter((item) => item !== skillId)
      next.delete('skill')
      current.forEach((item) => next.append('skill', item))
    } else if (id.startsWith('city:')) {
      const cityId = id.slice('city:'.length)
      const current = next.getAll('city').filter((item) => item !== cityId)
      next.delete('city')
      current.forEach((item) => next.append('city', item))
    }
    setSearchParams(next, { replace: true })
  }

  const activeFilters = useMemo<ActiveFilter[]>(() => {
    const list: ActiveFilter[] = []

    if (skillType !== 'all') {
      list.push({ id: 'skillType', label: SKILL_TYPE_LABELS[skillType] })
    }

    selectedSkillIds.forEach((id) => {
      const skill = subcategories.find((item) => item.id === id)
      if (skill) list.push({ id: `skill:${id}`, label: skill.name })
    })

    if (gender !== 'all') {
      list.push({ id: 'gender', label: GENDER_LABELS[gender] })
    }

    selectedCityIds.forEach((id) => {
      const city = cities.find((item) => item.id === id)
      if (city) list.push({ id: `city:${id}`, label: city.name })
    })

    return list
  }, [skillType, selectedSkillIds, gender, selectedCityIds])

  const filteredFavorites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const subcategoryBySkillId = new Map(
      skills.map(({ id, subcategoryId }) => [id, subcategoryId]),
    )

    return source.filter((card) => {
      const matchesSkillType =
        skillType === 'all' ||
        (skillType === 'teach' && card.teachSkills.length > 0) ||
        (skillType === 'learn' && card.learnSubcategories.length > 0)

      const matchesTeach =
        skillType !== 'learn' &&
        card.teachSkills.some(({ id }) =>
          selectedSkillIds.includes(subcategoryBySkillId.get(id) ?? id),
        )

      const matchesLearn =
        skillType !== 'teach' &&
        card.learnSubcategories.some(({ id }) => selectedSkillIds.includes(id))

      const matchesSkills =
        selectedSkillIds.length === 0 || matchesTeach || matchesLearn

      const matchesCity =
        selectedCityIds.length === 0 ||
        selectedCityIds.some((cityId) => {
          const city = cities.find((item) => item.id === cityId)
          return city ? card.location?.includes(city.name) : false
        })

      const matchesGender = gender === 'all' || card.gender === gender
      const matchesSearch =
        !q || card.teachSkills.some(({ name }) => name.toLowerCase().includes(q))

      return matchesSkillType && matchesSkills && matchesCity &&
        matchesGender && matchesSearch
    })
  }, [source, skills, skillType, selectedSkillIds, gender, selectedCityIds, searchQuery])

  const likedMap = useSelector((state: RootState) => {
    const map: Record<string, number> = {}
    source.forEach((card) => {
      map[card.id] = selectLikesCount(state, card.id)
    })
    return map
  })

  const createdAtMap = useSelector((state: RootState) => {
    const map: Record<string, string> = {}
    source.forEach((card) => {
      const user = selectUserById(state, card.id)
      if (user) map[card.id] = user.createdAt
    })
    return map
  })

  const sortedFavorites = useMemo(() => {
    const arr = [...filteredFavorites]

    if (sort === 'popular') {
      arr.sort((a, b) => (likedMap[b.id] ?? 0) - (likedMap[a.id] ?? 0))
    } else if (sort === 'new') {
      arr.sort((a, b) =>
        (createdAtMap[b.id] ?? '').localeCompare(createdAtMap[a.id] ?? ''),
      )
    } else if (sort === 'old') {
      arr.sort((a, b) =>
        (createdAtMap[a.id] ?? '').localeCompare(createdAtMap[b.id] ?? ''),
      )
    }

    return arr
  }, [filteredFavorites, sort, likedMap, createdAtMap])

  const hasCriteria = Boolean(searchQuery.trim()) || activeFilters.length > 0

  return (
    <>
      <main className={styles.favoritesPage}>
        <div className={styles.container}>
          <div className={styles.favoritesPageWrapper}>
            <aside className={styles.filtersBlock}>
              <FiltersPanel
                skillType={skillType}
                onSkillTypeChange={(value) => updateParam('skillType', value)}
                categories={categories}
                subcategories={subcategories}
                selectedSkillIds={selectedSkillIds}
                onToggleSkill={(id) => handleToggleSkills([id])}
                onToggleSkillGroup={handleToggleSkills}
                gender={gender}
                onGenderChange={(value) => updateParam('gender', value)}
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

              {source.length === 0 ? (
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
              ) : sortedFavorites.length === 0 ? (
                <Section title="Подходящие предложения:" count={0}>
                  <div className={styles.emptyState}>
                    <p className={styles.emptyText}>Ничего не найдено по выбранным фильтрам</p>
                    <Button
                      type="button"
                      className={styles.catalogButton}
                      onClick={() => navigate(ROUTES.HOME)}
                    >
                      Вернуться в каталог
                    </Button>
                  </div>
                </Section>
              ) : (
                <Section
                  title={hasCriteria ? 'Подходящие предложения:' : 'Избранное'}
                  count={sortedFavorites.length}
                  sort={{
                    label: 'Сортировка',
                    value: sort,
                    options: SORT_OPTIONS,
                    onChange: (value) => updateParam('sort', value),
                  }}
                >
                  <div className={styles.cardsGrid}>
                    {sortedFavorites.map((card) => (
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
    </>
  )
}
