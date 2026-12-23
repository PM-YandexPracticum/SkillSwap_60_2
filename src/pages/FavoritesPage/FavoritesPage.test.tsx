import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import FavoritesPage, { type FavoritesPageProps } from './index'
import authReducer from '@/store/slices/authSlice/authSlice'
import usersReducer from '@/store/slices/usersSlice/usersSlice'
import { favoritesReducer } from '@/store/slices/favoritesSlice/favoritesSlice'
import type { UserCardFullProps } from '@/components/UserCardFull/types'
import { favoriteCardsMock } from './mock'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

/**
 * Важно: тексты кнопок в моке специально не совпадают с подписями чипов
 * («Могу научить», «Мужской»), иначе getByText находит и чип, и кнопку мока.
 */
vi.mock('@/widgets/FiltersPanel', () => ({
  FiltersPanel: (props: {
    gender?: string
    skillType?: string
    onGenderChange: (value: string) => void
    onSkillTypeChange: (value: string) => void
    onReset: () => void
  }) => (
    <div
      data-testid="filters"
      data-gender={props.gender ?? ''}
      data-skill-type={props.skillType ?? ''}
    >
      <button
        type="button"
        data-testid="mock-gender-male"
        onClick={() => props.onGenderChange('male')}
      >
        Выбрать мужской пол
      </button>
      <button
        type="button"
        data-testid="mock-skill-teach"
        onClick={() => props.onSkillTypeChange('teach')}
      >
        Применить: могу научить
      </button>
      <button type="button" data-testid="mock-reset" onClick={props.onReset}>
        Сбросить фильтры
      </button>
    </div>
  ),
}))

function makeStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      users: usersReducer,
      favorites: favoritesReducer,
    },
  })
}

/** Показывает текущий search у MemoryRouter, чтобы проверять URL-параметры. */
function LocationProbe() {
  const location = useLocation()
  return <div data-testid="location-search">{location.search}</div>
}

function renderPage(
  initialEntries: string[] = ['/favorites'],
  favorites: FavoritesPageProps['favorites'] = favoriteCardsMock,
) {
  const store = makeStore()
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>
        <FavoritesPage favorites={favorites} />
        <LocationProbe />
      </MemoryRouter>
    </Provider>,
  )
  return store
}

function getSearchParams(): URLSearchParams {
  return new URLSearchParams(screen.getByTestId('location-search').textContent ?? '')
}

/**
 * Section рендерит счётчик числом внутри заголовка:
 * <h2>Избранное<span>{count}</span></h2>
 */
function getResultsCount(): number {
  const title = screen.getByRole('heading', { level: 2, name: /Избранное/i })
  const match = (title.textContent ?? '').match(/(\d+)\s*$/)
  if (!match) {
    throw new Error('Не удалось прочитать счётчик из заголовка секции')
  }
  return Number(match[1])
}

// --- Данные из мока, от которых строим ожидания ---

const totalCards = favoriteCardsMock.length

const maleCards = favoriteCardsMock.filter((card) => card.gender === 'male')
const maleCard = maleCards[0]
if (!maleCard) {
  throw new Error('В favoriteCardsMock должна быть карточка с gender="male"')
}

const maleSkills = [...maleCard.teachSkills, ...maleCard.learnSubcategories]
const maleSkillName = maleSkills[0]?.name
if (!maleSkillName) {
  throw new Error('У male-карточки должен быть хотя бы один навык')
}

function matchesSkillName(card: UserCardFullProps, query: string): boolean {
  const q = query.trim().toLowerCase()
  return [...card.teachSkills, ...card.learnSubcategories].some((skill) =>
    skill.name.toLowerCase().includes(q),
  )
}

const expectedMaleSearchCount = maleCards.filter((card) =>
  matchesSkillName(card, maleSkillName),
).length

const expectedSearchOnlyCount = favoriteCardsMock.filter((card) =>
  matchesSkillName(card, maleSkillName),
).length

const comboSkillType = maleCard.teachSkills.length > 0 ? 'teach' : 'learn'
const comboSkillLabel = comboSkillType === 'teach' ? 'Могу научить' : 'Хочу научиться'
const expectedMaleTypeCount = maleCards.filter((card) =>
  comboSkillType === 'teach'
    ? card.teachSkills.length > 0
    : card.learnSubcategories.length > 0,
).length

describe('FavoritesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('рендерит сайдбар, карточки и общий счётчик', () => {
    renderPage()

    expect(screen.getByTestId('filters')).toBeInTheDocument()
    expect(screen.getAllByText('Виктория').length).toBeGreaterThan(0)
    expect(getResultsCount()).toBe(totalCards)

    // без активных фильтров чипов и кнопок удаления нет
    expect(screen.queryByRole('button', { name: /удалить/i })).not.toBeInTheDocument()
  })

  it('пустое избранное: показывает заглушку и ведёт в каталог', () => {
    renderPage(['/favorites'], [])

    expect(screen.getByText(/в избранном пока ничего нет/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /вернуться в каталог/i }))
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('пустой результат фильтрации: заглушка, кнопка каталога, секция не рендерится', () => {
    renderPage(['/favorites?q=несуществующий-навык'])

    expect(screen.getByText(/ничего не найдено по выбранным фильтрам/i)).toBeInTheDocument()
    // В этой ветке Section не монтируется, поэтому нет ни заголовка секции, ни счётчика
    expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /вернуться в каталог/i }))
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('фильтр по полу из сайдбара обновляет URL, список и счётчик', async () => {
    renderPage()

    fireEvent.click(screen.getByTestId('mock-gender-male'))

    await waitFor(() => {
      expect(getSearchParams().get('gender')).toBe('male')
    })

    expect(screen.getByTestId('filters')).toHaveAttribute('data-gender', 'male')
    expect(screen.getByText('Мужской')).toBeInTheDocument()
    expect(screen.getAllByText(maleCard.name).length).toBeGreaterThan(0)
    expect(getResultsCount()).toBe(maleCards.length)
  })

  it('сочетание фильтра по полу и поиска по навыку', () => {
    const params = new URLSearchParams({
      gender: 'male',
      // проверяем регистронезависимость поиска
      q: maleSkillName.toUpperCase(),
    })

    renderPage([`/favorites?${params.toString()}`])

    expect(screen.getByText('Мужской')).toBeInTheDocument()
    expect(screen.getAllByText(maleCard.name).length).toBeGreaterThan(0)
    expect(getResultsCount()).toBe(expectedMaleSearchCount)
  })

  it('сочетание gender и skillType: список, счётчик и два чипа', () => {
    const params = new URLSearchParams({
      gender: 'male',
      skillType: comboSkillType,
    })

    renderPage([`/favorites?${params.toString()}`])

    expect(screen.getByTestId('filters')).toHaveAttribute('data-gender', 'male')
    expect(screen.getByTestId('filters')).toHaveAttribute('data-skill-type', comboSkillType)
    expect(screen.getByText('Мужской')).toBeInTheDocument()
    expect(screen.getByText(comboSkillLabel, { exact: true })).toBeInTheDocument()
    expect(getResultsCount()).toBe(expectedMaleTypeCount)
  })

  it('клик по крестику чипа удаляет фильтр и пересчитывает список', async () => {
    const params = new URLSearchParams({
      gender: 'male',
      q: maleSkillName,
    })

    renderPage([`/favorites?${params.toString()}`])
    expect(getResultsCount()).toBe(expectedMaleSearchCount)

    // у чипа «Мужской» одна кнопка удаления
    fireEvent.click(screen.getByRole('button', { name: /удалить/i }))

    await waitFor(() => {
      expect(screen.queryByText('Мужской')).not.toBeInTheDocument()
    })

    expect(getSearchParams().has('gender')).toBe(false)
    expect(getSearchParams().get('q')).toBe(maleSkillName)
    expect(getResultsCount()).toBe(expectedSearchOnlyCount)
  })

  it('кнопка «Сбросить фильтры» очищает URL и все активные фильтры', async () => {
    const params = new URLSearchParams({
      gender: 'male',
      skillType: comboSkillType,
      sort: 'old',
    })

    renderPage([`/favorites?${params.toString()}`])

    expect(screen.getByText('Мужской')).toBeInTheDocument()
    expect(screen.getByText(comboSkillLabel, { exact: true })).toBeInTheDocument()

    fireEvent.click(screen.getByTestId('mock-reset'))

    await waitFor(() => {
      expect(getSearchParams().toString()).toBe('')
    })

    expect(screen.queryByText('Мужской')).not.toBeInTheDocument()
    expect(screen.queryByText(comboSkillLabel, { exact: true })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /удалить/i })).not.toBeInTheDocument()
    expect(getResultsCount()).toBe(totalCards)
    expect(screen.getByTestId('filters')).toHaveAttribute('data-gender', 'all')
    expect(screen.getByTestId('filters')).toHaveAttribute('data-skill-type', 'all')
  })

  it('клик по типу навыка в сайдбаре добавляет чип и пишет URL-параметр', async () => {
    renderPage()

    fireEvent.click(screen.getByTestId('mock-skill-teach'))

    await waitFor(() => {
      expect(getSearchParams().get('skillType')).toBe('teach')
    })

    expect(screen.getByText('Могу научить', { exact: true })).toBeInTheDocument()
  })

  it('сортировка по умолчанию — «Сначала новые»', () => {
    renderPage()

    expect(screen.getByRole('combobox', { name: /сортировка/i })).toHaveValue('new')
  })

  it('смена сортировки сохраняется в URL', async () => {
    renderPage()

    const select = screen.getByRole('combobox', { name: /сортировка/i })
    fireEvent.change(select, { target: { value: 'popular' } })

    await waitFor(() => {
      expect(screen.getByRole('combobox', { name: /сортировка/i })).toHaveValue('popular')
    })

    expect(getSearchParams().get('sort')).toBe('popular')
  })

  it('сортировка восстанавливается из URL', () => {
    renderPage(['/favorites?sort=old'])

    expect(screen.getByRole('combobox', { name: /сортировка/i })).toHaveValue('old')
  })
})
