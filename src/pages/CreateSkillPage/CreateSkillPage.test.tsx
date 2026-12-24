import { fireEvent, render, screen, within } from '@testing-library/react'
import { Provider } from 'react-redux'
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchSkills } from '@/api/skills'
import { fetchUsers } from '@/api/users'
import { ROUTES } from '@/shared/lib/constants'
import type { Skill, User } from '@/shared/types'
import { store } from '@/store'
import CreateSkillPage from './index'

vi.mock('@/api/users', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/api/users')>()),
  fetchUsers: vi.fn(),
}))
vi.mock('@/api/skills', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/api/skills')>()),
  fetchSkills: vi.fn(),
}))

const users: User[] = ['Иван', 'Анна', 'Максим', 'Мария', 'София', 'Александра'].map(
  (name, index) => ({
    id: `u${index + 1}`,
    name,
    email: `user${index + 1}@example.com`,
    cityId: 'moscow',
    birthDate: '2000-01-01',
    gender: 'other',
    avatarUrl: null,
    aboutMe: '',
    learningSubcategoryIds: ['art-therapy'],
    createdAt: '2025-01-01',
  }),
)

function skill(id: string, authorId: string, subcategoryId: string, title: string): Skill {
  return {
    id,
    authorId,
    subcategoryId,
    title,
    description: `Описание: ${title}`,
    imageUrls: [],
    createdAt: '2025-01-01',
  }
}

const skills = [
  skill('s1', 'u1', 'music-and-sound', 'Барабаны'),
  skill('s2', 'u2', 'english', 'Английский'),
  skill('s3', 'u2', 'photography', 'Фотография'),
  skill('s4', 'u2', 'video-editing', 'Видеомонтаж'),
  skill('s5', 'u3', 'cooking', 'Кулинария'),
  skill('s6', 'u5', 'unknown', 'Неизвестный навык'),
  skill('s7', 'u1', 'unknown', 'Другой неизвестный навык'),
  skill('s8', 'u6', 'drawing-and-illustration', 'Рисование'),
  skill('s9', 'u1', 'acting', 'Актёрское мастерство'),
]

function LocationProbe() {
  return <output>{useLocation().pathname}</output>
}

function renderPage(id: string) {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/skill/${id}`]}>
        <Link to="/skill/s5">Открыть другую категорию</Link>
        <LocationProbe />
        <Routes>
          <Route path={ROUTES.SKILL} element={<CreateSkillPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

beforeAll(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
})
afterAll(() => vi.unstubAllGlobals())

beforeEach(() => {
  vi.mocked(fetchUsers).mockResolvedValue([...users, users[1]])
  vi.mocked(fetchSkills).mockResolvedValue(skills)
})

const getSlider = () => within(screen.getByRole('region', { name: 'Похожие предложения' }))

describe('Похожие предложения на странице навыка', () => {
  it('подбирает авторов по категории и открывает подходящий навык, а не первый произвольный', async () => {
    renderPage('s1')
    await screen.findByRole('heading', { name: 'Барабаны' })

    const cards = getSlider().getAllByRole('article')
    expect(cards).toHaveLength(2)
    expect(within(cards[0]).getByText('Анна')).toBeInTheDocument()
    expect(within(cards[0]).getByText('Фотография')).toBeInTheDocument()
    expect(within(cards[1]).getByText('Александра')).toBeInTheDocument()

    fireEvent.click(within(cards[0]).getByRole('button', { name: 'Подробнее' }))

    await screen.findByRole('heading', { name: 'Фотография' })
    expect(screen.getByText('/skill/s3')).toBeInTheDocument()
    expect(screen.getByText('Описание: Фотография')).toBeInTheDocument()
    expect(screen.getByText('Анна')).toBeInTheDocument()
    expect(getSlider().getAllByRole('article')).toHaveLength(2)
    expect(getSlider().getByText('Иван')).toBeInTheDocument()
    expect(getSlider().queryByText('Анна')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Открыть другую категорию' }))
    await screen.findByRole('heading', { name: 'Кулинария' })
    expect(getSlider().getByText('Похожих предложений пока нет')).toBeInTheDocument()
  })

  it('показывает пустое состояние, если категория неизвестна', async () => {
    renderPage('s6')
    await screen.findByRole('heading', { name: 'Неизвестный навык' })
    expect(getSlider().getByRole('status')).toHaveTextContent('Похожих предложений пока нет')
    expect(getSlider().queryByRole('article')).not.toBeInTheDocument()
  })
})
