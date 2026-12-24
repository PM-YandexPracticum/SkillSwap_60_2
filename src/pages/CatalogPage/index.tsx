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
import { useNavigate, useSearchParams } from 'react-router-dom'
import { FiltersPanel } from '@/widgets/FiltersPanel/FiltersPanel'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section/Section'
import { UserCardFull } from '@/components/UserCardFull/UserCardFull'
import type { SkillTagItem } from '@/entities/categories/model/types'
import type { UserCardFullProps } from '@/components/UserCardFull/types'
import type { GenderRadioValue } from '@/components/ui/GenderRadio'
import type { SkillTypeRadioValue } from '@/components/ui/SkillTypeRadio'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { cities } from '@/entities/city/model/cities'
import { toUserCardProps } from '@/entities/user/lib/userCardProps'
import type { User } from '@/entities/user'
import { selectRequestStatusBySkill } from '@/store/slices/requestsSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  loadUsers,
  selectUsers,
  selectUsersError,
  selectUsersStatus,
} from '@/store/slices/usersSlice/usersSlice';
import {
  loadSkills,
  selectSkills,
  selectSkillsError,
  selectSkillsLoading,
} from '@/store/slices/skillsSlice';
import { ROUTES } from '@/shared/lib/constants';
import type { Skill } from '@/shared/types';
import { RegistrationSuccessModal } from '@/components/RegistrationSuccessModal'
import {
  clearRegistrationSuccess,
  selectIsRegistrationSuccess,
} from '@/store/slices/authSlice/authSlice'
import { ActiveFiltersList } from '../../widgets/ActiveFiltersList/ActiveFiltersList.tsx'
import styles from './CatalogPage.module.css';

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
  searchQuery: string = '',
): UserCardFullProps[] {
  const skillsByAuthor = new Map<string, { tags: SkillTagItem[]; subIds: string[] }>()

  for (const skill of skills) {
    const sub = SUBCATEGORY_MAP.get(skill.subcategoryId)
    const entry = skillsByAuthor.get(skill.authorId) ?? { tags: [], subIds: [] }

    entry.tags.push({
      id: skill.id,
      name: skill.title,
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

      if (filters.selectedCityIds.length > 0 && !filters.selectedCityIds.includes(user.cityId)) {
        return false
      }

      const teachTags = skillsByAuthor.get(user.id)?.tags ?? []
      const teachSubIds = skillsByAuthor.get(user.id)?.subIds ?? []
      const learnIds = user.learningSubcategoryIds ?? []

      if (searchQuery.length > 0 && teachTags.length === 0) return false
      if (filters.skillType === 'teach' && teachTags.length === 0) return false
      if (filters.skillType === 'learn' && learnIds.length === 0) return false

      if (filters.selectedSkillIds.length > 0) {
        const matchesTeach = teachSubIds.some((id) => filters.selectedSkillIds.includes(id))
        const matchesLearn = learnIds.some((id) => filters.selectedSkillIds.includes(id))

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
  const skillId = card.teachSkills[0]?.id
  const exchangeProposed = useAppSelector((state) =>
    Boolean(state.auth.session && skillId && selectRequestStatusBySkill(state, skillId)),
  )

  return (
    <UserCardFull
      {...card}
      onDetailsClick={onDetailsClick}
      exchangeProposed={exchangeProposed}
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

function sortByCreatedAtAsc(
  cards: readonly UserCardFullProps[],
  createdAtByUserId: ReadonlyMap<string, string>,
): UserCardFullProps[] {
  return [...cards].sort((a, b) => {
    const dateA = createdAtByUserId.get(a.id) ?? '';
    const dateB = createdAtByUserId.get(b.id) ?? '';
    return dateA === dateB ? a.id.localeCompare(b.id) : dateA.localeCompare(dateB);
  });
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

  type SortValue = 'new' | 'old' | 'popular';

export default function CatalogPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const users = useAppSelector(selectUsers)
  const usersStatus = useAppSelector(selectUsersStatus)
  const usersError = useAppSelector(selectUsersError)
  const skills = useAppSelector(selectSkills)
  const skillsLoading = useAppSelector(selectSkillsLoading)
  const skillsError = useAppSelector(selectSkillsError)
  const favoritesByUser = useAppSelector((state) => state.favorites.byUser)
  const isRegistrationSuccess = useAppSelector(selectIsRegistrationSuccess)

  const handleCloseRegistrationSuccess = () => dispatch(clearRegistrationSuccess())

  const [skillType, setSkillType] = useState<SkillTypeRadioValue>('all')
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([])
  const [gender, setGender] = useState<GenderRadioValue>('all')
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>([])
  const [showAllPopular, setShowAllPopular] = useState(false)
  const [showAllNewest, setShowAllNewest] = useState(false)
  const [shuffleSeed] = useState(() => Math.floor(Math.random() * 2 ** 31))
  const [sort, setSort] = useState<SortValue>('new')

  // инициализация состояния из URL при первой загрузке
  useEffect(() => {
    const type = searchParams.get('type') as SkillTypeRadioValue
    const genderParam = searchParams.get('gender') as GenderRadioValue
    const skillsParam = searchParams.get('skills')
    const citiesParam = searchParams.get('cities')
    const sortParam = searchParams.get('sort') as SortValue

    if (type && ['all', 'teach', 'learn'].includes(type)) setSkillType(type)
    if (genderParam && ['all', 'male', 'female'].includes(genderParam)) setGender(genderParam)
    if (skillsParam) setSelectedSkillIds(skillsParam.split(','))
    if (citiesParam) setSelectedCityIds(citiesParam.split(','))
    if (sortParam && ['new', 'old', 'popular'].includes(sortParam)) setSort(sortParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // чтение поискового запроса из URL (управляется Header)
  const searchQuery = (searchParams.get('q') ?? '').trim().toLowerCase()

  // фильтрация навыков по поиску ДО построения карточек
  const filteredSkills = useMemo(() => {
    if (!searchQuery) return skills
    return skills.filter((skill) => skill.title.toLowerCase().includes(searchQuery))
  }, [skills, searchQuery])

  // синхронизация локального состояния фильтров с URL
  useEffect(() => {
    const params = new URLSearchParams()

    const currentQ = searchParams.get('q')
    if (currentQ) params.set('q', currentQ)

    if (skillType !== 'all') params.set('type', skillType)
    if (gender !== 'all') params.set('gender', gender)
    if (selectedSkillIds.length > 0) params.set('skills', selectedSkillIds.join(','))
    if (selectedCityIds.length > 0) params.set('cities', selectedCityIds.join(','))
    if (sort !== 'new') params.set('sort', sort)

    if (searchParams.toString() !== params.toString()) {
      setSearchParams(params, { replace: true })
    }
  }, [skillType, gender, selectedSkillIds, selectedCityIds, sort, searchParams, setSearchParams])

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

  const toggleId = (id: string, setter: Dispatch<SetStateAction<string[]>>) => {
    setter((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const handleResetFilters = () => {
    setSkillType('all')
    setSelectedSkillIds([])
    setGender('all')
    setSelectedCityIds([])
    setSort('new')
    setSearchParams({}, { replace: true })
  }

  // Карточки
  const allCards = useMemo(
    () =>
      buildCardItems(
        users,
        filteredSkills,
        { skillType, selectedSkillIds, gender, selectedCityIds },
        searchQuery,
      ),
    [users, filteredSkills, skillType, selectedSkillIds, gender, selectedCityIds, searchQuery],
  )

  const likesByUserId = useMemo(() => countLikesByTargetId(favoritesByUser), [favoritesByUser])

  const createdAtByUserId = useMemo(
    () => new Map(users.map((user) => [user.id, user.createdAt ?? ''])),
    [users],
  )

  // сортировка применяется только к отфильтрованным/поисковым карточкам
  const sortedCards = useMemo(() => {
    if (sort === 'old') return sortByCreatedAtAsc(allCards, createdAtByUserId)
    if (sort === 'popular') return sortByLikesDesc(allCards, likesByUserId)
    return sortByCreatedAtDesc(allCards, createdAtByUserId)
  }, [allCards, sort, createdAtByUserId, likesByUserId])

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
    searchQuery,
  ].join('|')

  const { visibleCount, isLoadingMore, hasMore, sentinelRef } = useInfiniteReveal({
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

  // флаг активности поиска или фильтров
  const isSearchOrFilterActive =
    searchQuery.length > 0 ||
    skillType !== 'all' ||
    selectedSkillIds.length > 0 ||
    gender !== 'all' ||
    selectedCityIds.length > 0

  const handleSkillDetailsClick = (skillId: string) => {
    navigate(ROUTES.SKILL.replace(':id', skillId))
  }

  const renderCards = (items: readonly UserCardFullProps[]) => (
    <div className={styles.grid}>
      {items.map((user) => (
        <CatalogCard key={user.id} {...user} onDetailsClick={handleSkillDetailsClick} />
      ))}
    </div>
  )

  const activeFilters = useMemo(() => {
    const list: { id: string; label: string }[] = []

    if (skillType !== 'all') {
      list.push({
        id: 'skillType',
        label: skillType === 'teach' ? 'Могу научить' : 'Хочу научиться',
      })
    }

    selectedSkillIds.forEach((id) => {
      const sub = SUBCATEGORY_MAP.get(id)
      if (sub) {
        list.push({ id: `skill:${id}`, label: sub.name })
      }
    })

    if (gender !== 'all') {
      list.push({
        id: 'gender',
        label: gender === 'male' ? 'Мужской' : 'Женский',
      })
    }

    selectedCityIds.forEach((id) => {
      const city = cities.find((c) => c.id === id)
      if (city) {
        list.push({ id: `city:${id}`, label: city.name })
      }
    })

    return list
  }, [skillType, selectedSkillIds, gender, selectedCityIds])

  const handleDeleteActiveFilter = (id: string) => {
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

  let content: ReactNode

  if (showErrorState) {
    content = (
      <div className={styles.status} role="alert">
        <p className={styles.statusText}>{loadError ?? 'Не удалось загрузить данные каталога'}</p>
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
  } else if (isSearchOrFilterActive && allCards.length === 0) {
    const hasActiveFilters =
      skillType !== 'all' ||
      selectedSkillIds.length > 0 ||
      gender !== 'all' ||
      selectedCityIds.length > 0

    content = (
      <div className={styles.status}>
        <p className={styles.statusText}>Ничего не найдено</p>
        {hasActiveFilters && (
          <Button variant="outline" onClick={handleResetFilters} style={{ marginTop: '16px' }}>
            Сбросить фильтры
          </Button>
        )}
      </div>
    )
  } else if (isSearchOrFilterActive) {
    content = (
      <Section
        title={`Подходящие предложения: ${sortedCards.length}`}
        sort={{
          label: '',
          value: sort,
          options: [
            { value: 'new', label: 'Сначала новые' },
            { value: 'old', label: 'Сначала старые' },
            { value: 'popular', label: 'Сначала популярные' },
          ],
          onChange: (value) => setSort(value as SortValue),
        }}
      >
        {renderCards(sortedCards)}
      </Section>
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
            expanded: showAllPopular,
          }}
        >
          {renderCards(popularCards)}
        </Section>
        <Section
          title="Новое"
          action={{
            label: showAllNewest ? 'Свернуть' : 'Смотреть все',
            onClick: () => setShowAllNewest((prev) => !prev),
            expanded: showAllNewest,
          }}
        >
          {renderCards(newestCards)}
        </Section>
        <Section title="Рекомендуем">
          {renderCards(visibleRecommendedCards)}
          {hasMore && <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />}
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
          {activeFilters.length > 0 && (
            <ActiveFiltersList filters={activeFilters} onDelete={handleDeleteActiveFilter} />
          )}
          {content}
        </div>
      </main>

      {isRegistrationSuccess && (
        <RegistrationSuccessModal onClose={handleCloseRegistrationSuccess} />
      )}
    </>
  )
}
