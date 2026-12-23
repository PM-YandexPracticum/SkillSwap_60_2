import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Header } from '@/widgets/Header/Header'
import { Footer } from '@/widgets/Footer/Footer'
import { FiltersPanel } from '@/widgets/FiltersPanel/FiltersPanel'
import { Section } from '@/components/ui/Section/Section'
import { UserCardFull } from '@/components/UserCardFull/UserCardFull'
import type { SkillTagItem, UserCardFullProps } from '@/components/UserCardFull/types'
import type { GenderRadioValue } from '@/components/ui/GenderRadio'
import type { SkillTypeRadioValue } from '@/components/ui/SkillTypeRadio'
import { toUserCardProps } from '@/entities/user/lib/userCardProps'
import type { User } from '@/entities/user'
import type { AppDispatch } from '@/store'
import { selectCurrentUser, logout } from '@/store/slices/authSlice/authSlice'
import {
  loadUsers,
  selectUsers,
  selectUsersStatus,
} from '@/store/slices/usersSlice/usersSlice'
import {
  loadSkills,
  selectSkills,
  selectSkillsLoading,
} from '@/store/slices/skillsSlice'
import type { Skill } from '@/shared/types'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { cities } from '@/entities/city/model/cities'
import styles from './CatalogPage.module.css'

const SUBCATEGORY_MAP = new Map(subcategories.map((item) => [item.id, item]))

function buildCardItems(
  users: readonly User[],
  skills: readonly Skill[],
  likedIds: ReadonlySet<string>,
  filters: {
    searchQuery: string
    skillType: SkillTypeRadioValue
    selectedSkillIds: readonly string[]
    gender: GenderRadioValue
    selectedCityIds: readonly string[]
  },
): UserCardFullProps[] {
  const skillsByAuthor = new Map<string, SkillTagItem[]>()
  const skillSubcategoryIdsByAuthor = new Map<string, string[]>()

  for (const skill of skills) {
    const sub = SUBCATEGORY_MAP.get(skill.subcategoryId)
    const tags = skillsByAuthor.get(skill.authorId) ?? []
    tags.push({
      id: skill.id,
      name: sub?.name ?? skill.title,
      categoryId: sub?.categoryId ?? 'education',
    })
    skillsByAuthor.set(skill.authorId, tags)

    const subIds = skillSubcategoryIdsByAuthor.get(skill.authorId) ?? []
    subIds.push(skill.subcategoryId)
    skillSubcategoryIdsByAuthor.set(skill.authorId, subIds)
  }

  const normalizedQuery = filters.searchQuery.trim().toLowerCase()

  return users
    .filter((user) => {
      if (filters.gender !== 'all' && user.gender !== filters.gender) {
        return false
      }

      if (
        filters.selectedCityIds.length > 0 &&
        !filters.selectedCityIds.includes(user.cityId)
      ) {
        return false
      }

      const teachTags = skillsByAuthor.get(user.id) ?? []
      const teachSubIds = skillSubcategoryIdsByAuthor.get(user.id) ?? []
      const learnIds = user.learningSubcategoryIds ?? []

      if (filters.skillType === 'teach' && teachTags.length === 0) {
        return false
      }
      if (filters.skillType === 'learn' && learnIds.length === 0) {
        return false
      }

      if (filters.selectedSkillIds.length > 0) {
        const matchesTeach = teachSubIds.some((id) =>
          filters.selectedSkillIds.includes(id),
        )
        const matchesLearn = learnIds.some((id) =>
          filters.selectedSkillIds.includes(id),
        )

        if (filters.skillType === 'teach' && !matchesTeach) return false
        if (filters.skillType === 'learn' && !matchesLearn) return false
        if (filters.skillType === 'all' && !matchesTeach && !matchesLearn) {
          return false
        }
      }

      if (normalizedQuery) {
        const inName = user.name.toLowerCase().includes(normalizedQuery)
        const inTeach = teachTags.some((tag) =>
          tag.name.toLowerCase().includes(normalizedQuery),
        )
        if (!inName && !inTeach) return false
      }

      return true
    })
    .map((user) => {
      const base = toUserCardProps(user)
      const learnSubcategories: SkillTagItem[] = (user.learningSubcategoryIds ?? [])
        .map((id) => SUBCATEGORY_MAP.get(id))
        .filter((sub): sub is NonNullable<typeof sub> => Boolean(sub))
        .map((sub) => ({
          id: sub.id,
          name: sub.name,
          categoryId: sub.categoryId,
        }))

      return {
        ...base,
        teachSkills: skillsByAuthor.get(user.id) ?? [],
        learnSubcategories,
        likeCount: 0,
        isLiked: likedIds.has(user.id),
      }
    })
}

export default function CatalogPage() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const currentUser = useSelector(selectCurrentUser) ?? null
  const users = useSelector(selectUsers)
  const usersStatus = useSelector(selectUsersStatus)
  const skills = useSelector(selectSkills)
  const skillsLoading = useSelector(selectSkillsLoading)

  const [localLikedIds, setLocalLikedIds] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [skillType, setSkillType] = useState<SkillTypeRadioValue>('all')
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([])
  const [gender, setGender] = useState<GenderRadioValue>('all')
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>([])
  const [showAllPopular, setShowAllPopular] = useState(false)
  const [showAllNewest, setShowAllNewest] = useState(false)

  useEffect(() => {
    if (usersStatus === 'idle') {
      void dispatch(loadUsers())
    }
    if (!skillsLoading && skills.length === 0) {
      void dispatch(loadSkills())
    }
  }, [dispatch, usersStatus, skillsLoading, skills.length])

  const likedIds = useMemo(() => new Set(localLikedIds), [localLikedIds])

  const toggleId = (
    id: string,
    setter: Dispatch<SetStateAction<string[]>>,
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setSkillType('all')
    setSelectedSkillIds([])
    setGender('all')
    setSelectedCityIds([])
  }

  const filteredCards = useMemo(
    () =>
      buildCardItems(users, skills, likedIds, {
        searchQuery,
        skillType,
        selectedSkillIds,
        gender,
        selectedCityIds,
      }),
    [
      users,
      skills,
      likedIds,
      searchQuery,
      skillType,
      selectedSkillIds,
      gender,
      selectedCityIds,
    ],
  )

  const newestCards = useMemo(() => {
    const createdAtById = new Map<string, string>(
      users.map((user) => [user.id, user.createdAt ?? '']),
    )
    const limit = showAllNewest ? 9 : 3

    return [...filteredCards]
      .sort((a, b) => {
        const dateA = createdAtById.get(a.id) ?? ''
        const dateB = createdAtById.get(b.id) ?? ''
        return dateB.localeCompare(dateA)
      })
      .slice(0, limit)
  }, [filteredCards, users, showAllNewest])

  const popularCards = filteredCards.slice(0, showAllPopular ? 9 : 3)
  const recommendedCards = filteredCards.slice(0, 9)

  const handleSkillDetailsClick = (skillId: string) => {
    navigate(`/skill/${skillId}`)
  }

  const handleUserLikeChange = (userId: string, nextIsLiked: boolean) => {
    setLocalLikedIds((prev) => {
      const next = new Set(prev)
      if (nextIsLiked) {
        next.add(userId)
      } else {
        next.delete(userId)
      }
      return Array.from(next)
    })
  }

  const renderCards = (items: readonly UserCardFullProps[]) => (
    <div className={styles.grid}>
      {items.map((user) => (
        <UserCardFull
          key={user.id}
          {...user}
          onDetailsClick={handleSkillDetailsClick}
          onLikeChange={(nextIsLiked) => handleUserLikeChange(user.id, nextIsLiked)}
        />
      ))}
    </div>
  )

  return (
    <div className={styles.page}>
      <Header
        currentUser={currentUser}
        onSearch={setSearchQuery}
        onLogout={() => dispatch(logout())}
      />

      <main className={styles.main}>
        <FiltersPanel
          onReset={handleResetFilters}
          skillType={skillType}
          onSkillTypeChange={setSkillType}
          categories={categories}
          subcategories={subcategories}
          selectedSkillIds={selectedSkillIds}
          onToggleSkill={(id) => toggleId(id, setSelectedSkillIds)}
          gender={gender}
          onGenderChange={setGender}
          cities={cities}
          selectedCityIds={selectedCityIds}
          onToggleCity={(id) => toggleId(id, setSelectedCityIds)}
        />

        <div className={styles.sections}>
          <Section
            title="Популярное"
            action={{
              label: showAllPopular ? 'Свернуть' : 'Смотреть все',
              onClick: () => setShowAllPopular((prev) => !prev),
            }}
          >
            {renderCards(popularCards)}
          </Section>

          <Section
            title="Новое"
            action={{
              label: showAllNewest ? 'Свернуть' : 'Смотреть все',
              onClick: () => setShowAllNewest((prev) => !prev),
            }}
          >
            {renderCards(newestCards)}
          </Section>

          <Section title="Рекомендуем">{renderCards(recommendedCards)}</Section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
