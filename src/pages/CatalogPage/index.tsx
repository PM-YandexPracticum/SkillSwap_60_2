import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type RefObject,
  type SetStateAction,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiltersPanel } from '@/widgets/FiltersPanel/FiltersPanel'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section/Section'
import { UserCardFull } from '@/components/UserCardFull/UserCardFull'
import type { SkillTagItem, UserCardFullProps } from '@/components/UserCardFull/types'
import type { GenderRadioValue } from '@/components/ui/GenderRadio'
import type { SkillTypeRadioValue } from '@/components/ui/SkillTypeRadio'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { cities } from '@/entities/city/model/cities'
import { toUserCardProps } from '@/entities/user/lib/userCardProps'
import type { User } from '@/entities/user'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { useFavorite } from '@/features/favorites/model/useFavorite'
import {
  loadUsers,
  selectUsers,
  selectUsersError,
  selectUsersStatus,
} from '@/store/slices/usersSlice/usersSlice'
import {
  loadSkills,
  selectSkills,
  selectSkillsError,
  selectSkillsLoading,
} from '@/store/slices/skillsSlice'
import { ROUTES } from '@/shared/lib/constants'
import type { Skill } from '@/shared/types'
import { RegistrationSuccessModal } from '@/components/RegistrationSuccessModal'
import {
  clearRegistrationSuccess,
  selectIsRegistrationSuccess,
} from '@/store/slices/authSlice/authSlice'
import styles from './CatalogPage.module.css'

const SUBCATEGORY_MAP = new Map(subcategories.map((item) => [item.id, item]))

const SECTION_PREVIEW_COUNT = 3
const SECTION_EXPANDED_COUNT = 6
const RECOMMENDED_PAGE_SIZE = 6
const RECOMMENDED_DELAY_MS = 1000

interface CatalogFilters {
  skillType: SkillTypeRadioValue
  selectedSkillIds: readonly string[]
  gender: GenderRadioValue
  selectedCityIds: readonly string[]
}

/** Собирает карточки: предложения привязываются к автору через authorId */
function buildCardItems(
  users: readonly User[],
  skills: readonly Skill[],
  filters: CatalogFilters,
): UserCardFullProps[] {
  const skillsByAuthor = new Map<string, { tags: SkillTagItem[]; subIds: string[] }>()

  for (const skill of skills) {
    const sub = SUBCATEGORY_MAP.get(skill.subcategoryId)
    const entry = skillsByAuthor.get(skill.authorId) ?? { tags: [], subIds: [] }

    entry.tags.push({
      id: skill.id,
      name: sub?.name ?? skill.title,
      categoryId: sub?.categoryId ?? 'education',
    })
    entry.subIds.push(skill.subcategoryId)
    skillsByAuthor.set(skill.authorId, entry)
  }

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

      const teachTags = skillsByAuthor.get(user.id)?.tags ?? []
      const teachSubIds = skillsByAuthor.get(user.id)?.subIds ?? []
      const learnIds = user.learningSubcategoryIds ?? []

      if (filters.skillType === 'teach' && teachTags.length === 0) return false
      if (filters.skillType === 'learn' && learnIds.length === 0) return false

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
        teachSkills: skillsByAuthor.get(user.id)?.tags ?? [],
        learnSubcategories,
      }
    })
}

interface CatalogCardProps extends UserCardFullProps {
  onDetailsClick: (id: string) => void
}

function CatalogCard({ onDetailsClick, ...card }: CatalogCardProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const { likeCount, isLiked, canToggle, setLiked } = useFavorite(card.id)

  const handleLikeChange = (nextIsLiked: boolean) => {
    if (!canToggle) {
      navigate(ROUTES.LOGIN, { state: { from: location } })
      return
    }
    setLiked(nextIsLiked)
  }

  return (
    <UserCardFull
      {...card}
      likeCount={likeCount}
      isLiked={isLiked}
      onLikeChange={handleLikeChange}
      onDetailsClick={onDetailsClick}
    />
  )
}

// ─── Сортировки и перемешивание ──────────────────────────────

function countLikesByTargetId(
  favoritesByUser: Readonly<Record<string, readonly string[]>>,
): Map<string, number> {
  const likesByUserId = new Map<string, number>()

  for (const favoriteIds of Object.values(favoritesByUser)) {
    for (const targetUserId of new Set(favoriteIds)) {
      likesByUserId.set(targetUserId, (likesByUserId.get(targetUserId) ?? 0) + 1)
    }
  }

  return likesByUserId
}

function sortByLikesDesc(
  cards: readonly UserCardFullProps[],
  likesByUserId: ReadonlyMap<string, number>,
): UserCardFullProps[] {
  return [...cards].sort((a, b) => {
    const diff = (likesByUserId.get(b.id) ?? 0) - (likesByUserId.get(a.id) ?? 0)
    return diff !== 0 ? diff : a.id.localeCompare(b.id)
  })
}

function sortByCreatedAtDesc(
  cards: readonly UserCardFullProps[],
  createdAtByUserId: ReadonlyMap<string, string>,
): UserCardFullProps[] {
  return [...cards].sort((a, b) => {
    const dateA = createdAtByUserId.get(a.id) ?? ''
    const dateB = createdAtByUserId.get(b.id) ?? ''
    return dateA === dateB ? a.id.localeCompare(b.id) : dateB.localeCompare(dateA)
  })
}

function createRandom(seed: number): () => number {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function shuffleCards<T>(items: readonly T[], seed: number): T[] {
  const random = createRandom(seed)
  const result = [...items]

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

// ─── Бесконечный скролл ──────────────────────────────────────

interface UseInfiniteRevealOptions {
  pageSize: number
  total: number
  resetKey: string
  delayMs?: number
}

interface UseInfiniteRevealResult {
  visibleCount: number
  isLoadingMore: boolean
  hasMore: boolean
  sentinelRef: RefObject<HTMLDivElement>
}

function useInfiniteReveal({
  pageSize,
  total,
  resetKey,
  delayMs = 1000,
}: UseInfiniteRevealOptions): UseInfiniteRevealResult {
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const loadingRef = useRef(false)
  const timeoutRef = useRef<number | null>(null)

  const clearPendingTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  // Смена фильтров — начинаем список заново
  useEffect(() => {
    clearPendingTimeout()
    loadingRef.current = false
    setIsLoadingMore(false)
    setVisibleCount(pageSize)
  }, [resetKey, pageSize, clearPendingTimeout])

  // Не оставляем таймер после размонтирования
  useEffect(
    () => () => {
      clearPendingTimeout()
      loadingRef.current = false
    },
    [clearPendingTimeout],
  )

  const hasMore = visibleCount < total

  const loadMore = useCallback(() => {
    if (loadingRef.current || timeoutRef.current !== null) return
    if (visibleCount >= total) return

    loadingRef.current = true
    setIsLoadingMore(true)
    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null
      loadingRef.current = false
      setIsLoadingMore(false)
      setVisibleCount((current) => Math.min(current + pageSize, total))
    }, delayMs)
  }, [visibleCount, total, pageSize, delayMs])

  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !hasMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadMore()
      },
      { rootMargin: '200px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasMore, loadMore])

  return { visibleCount, isLoadingMore, hasMore, sentinelRef }
}

// ─── Страница ────────────────────────────────────────────────

export default function CatalogPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const users = useAppSelector(selectUsers)
  const usersStatus = useAppSelector(selectUsersStatus)
  const usersError = useAppSelector(selectUsersError)
  const skills = useAppSelector(selectSkills)
  const skillsLoading = useAppSelector(selectSkillsLoading)
  const skillsError = useAppSelector(selectSkillsError)
  const favoritesByUser = useAppSelector((state) => state.favorites.byUser)
  const isRegistrationSuccess = useAppSelector(selectIsRegistrationSuccess)

  const handleCloseRegistrationSuccess = () => {
    dispatch(clearRegistrationSuccess())
  }

  const [skillType, setSkillType] = useState<SkillTypeRadioValue>('all')
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([])
  const [gender, setGender] = useState<GenderRadioValue>('all')
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>([])
  const [showAllPopular, setShowAllPopular] = useState(false)
  const [showAllNewest, setShowAllNewest] = useState(false)
  // Seed фиксируется на монтировании: порядок «Рекомендуем» не меняется от лайков и ре-рендеров
  const [shuffleSeed] = useState(() => Math.floor(Math.random() * 2 ** 31))

  // Загрузка данных при монтировании
  useEffect(() => {
    if (usersStatus === 'idle') {
      void dispatch(loadUsers())
    }
  }, [dispatch, usersStatus])

  // У skillsSlice нет статуса 'idle' — грузим один раз, если данных ещё нет
  const skillsRequestedRef = useRef(false)
  useEffect(() => {
    if (skillsRequestedRef.current) return
    if (skillsLoading || skills.length > 0 || skillsError !== null) return

    skillsRequestedRef.current = true
    void dispatch(loadSkills())
  }, [dispatch, skillsLoading, skills.length, skillsError])

  const handleRetry = () => {
    skillsRequestedRef.current = true
    if (usersStatus !== 'loading') void dispatch(loadUsers())
    if (!skillsLoading) void dispatch(loadSkills())
  }

  const toggleId = (
    id: string,
    setter: Dispatch<SetStateAction<string[]>>,
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleResetFilters = () => {
    setSkillType('all')
    setSelectedSkillIds([])
    setGender('all')
    setSelectedCityIds([])
  }

  // Карточки
  const allCards = useMemo(
    () =>
      buildCardItems(users, skills, {
        skillType,
        selectedSkillIds,
        gender,
        selectedCityIds,
      }),
    [users, skills, skillType, selectedSkillIds, gender, selectedCityIds],
  )

  const likesByUserId = useMemo(
    () => countLikesByTargetId(favoritesByUser),
    [favoritesByUser],
  )

  const createdAtByUserId = useMemo(
    () => new Map(users.map((user) => [user.id, user.createdAt ?? ''])),
    [users],
  )

  // «Популярное»: по убыванию лайков
  const popularCards = useMemo(() => {
    const limit = showAllPopular ? SECTION_EXPANDED_COUNT : SECTION_PREVIEW_COUNT
    return sortByLikesDesc(allCards, likesByUserId).slice(0, limit)
  }, [allCards, likesByUserId, showAllPopular])

  // «Новое»: по убыванию createdAt
  const newestCards = useMemo(() => {
    const limit = showAllNewest ? SECTION_EXPANDED_COUNT : SECTION_PREVIEW_COUNT
    return sortByCreatedAtDesc(allCards, createdAtByUserId).slice(0, limit)
  }, [allCards, createdAtByUserId, showAllNewest])

  // «Рекомендуем»: случайный порядок + порционная подгрузка
  const recommendedCards = useMemo(
    () => shuffleCards(allCards, shuffleSeed),
    [allCards, shuffleSeed],
  )

  const filtersKey = [
    skillType,
    gender,
    [...selectedSkillIds].sort().join(','),
    [...selectedCityIds].sort().join(','),
  ].join('|')

  const { visibleCount, isLoadingMore, hasMore, sentinelRef } =
    useInfiniteReveal({
      pageSize: RECOMMENDED_PAGE_SIZE,
      total: recommendedCards.length,
      resetKey: filtersKey,
      delayMs: RECOMMENDED_DELAY_MS,
    })

  const visibleRecommendedCards = recommendedCards.slice(0, visibleCount)

  const isInitialLoading =
    (users.length === 0 && (usersStatus === 'idle' || usersStatus === 'loading')) ||
    (skills.length === 0 && skillsLoading)

  const loadError = usersError ?? skillsError
  const showErrorState = loadError !== null && allCards.length === 0

  const handleUserDetailsClick = (userId: string) => {
    navigate(ROUTES.SKILL.replace(':id', () => userId))
  }

  const renderCards = (items: readonly UserCardFullProps[]) => (
    <div className={styles.grid}>
      {items.map((user) => (
        <CatalogCard
          key={user.id}
          {...user}
          onDetailsClick={handleUserDetailsClick}
        />
      ))}
    </div>
  )

  let content: ReactNode

  if (showErrorState) {
    content = (
      <div className={styles.status} role="alert">
        <p className={styles.statusText}>
          {loadError ?? 'Не удалось загрузить данные каталога'}
        </p>
        <Button onClick={handleRetry}>Повторить</Button>
      </div>
    )
  } else if (isInitialLoading) {
    content = (
      <div className={styles.status} role="status" aria-live="polite">
        <span className={styles.spinner} aria-hidden="true" />
        <p className={styles.statusText}>Загрузка...</p>
      </div>
    )
  } else if (allCards.length === 0) {
    content = (
      <div className={styles.status}>
        <p className={styles.statusText}>Ничего не найдено по выбранным фильтрам</p>
        <Button variant="outline" onClick={handleResetFilters}>
          Сбросить фильтры
        </Button>
      </div>
    )
  } else {
    content = (
      <>
        {loadError !== null && (
          <div className={styles.inlineError} role="alert">
            <span>{loadError}</span>
            <Button variant="outline" onClick={handleRetry}>
              Повторить
            </Button>
          </div>
        )}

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

        <Section title="Рекомендуем">
          {renderCards(visibleRecommendedCards)}

          {hasMore && (
            <div
              ref={sentinelRef}
              className={styles.sentinel}
              aria-hidden="true"
            />
          )}

          {isLoadingMore && (
            <div className={styles.loaderRow} role="status" aria-live="polite">
              <span className={styles.spinner} aria-hidden="true" />
              <span className={styles.loaderText}>Загружаем ещё...</span>
            </div>
          )}
        </Section>
      </>
    )
  }

  return (
    <>
      <div className={styles.page}>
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

          <div className={styles.sections}>{content}</div>
        </main>
      </div>
      {isRegistrationSuccess && (
        <RegistrationSuccessModal onClose={handleCloseRegistrationSuccess} />
      )}
    </>
  )
}
