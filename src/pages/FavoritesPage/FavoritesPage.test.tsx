import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import FavoritesPage from './index'
import { favoriteCardsMock } from './mock'

const mockNavigate = vi.fn()

vi.mock('@/store/hooks', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/store/hooks')>()
  return {
    ...actual,
    useAppDispatch: () => vi.fn(),
    useAppSelector: (selector: (state: unknown) => unknown) =>
      selector({
        auth: { session: null },
        users: { items: [] },
        favorites: { byUser: {} },
        skills: { items: [] },
      }),
  }
})

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('@/widgets/Header/AppHeader', () => ({
  AppHeader: () => <div data-testid="header">Header</div>,
}))

vi.mock('@/widgets/Footer', () => ({
  Footer: () => <div data-testid="footer">Footer</div>,
}))

vi.mock('@/widgets/FiltersPanel', () => ({
  FiltersPanel: ({ onGenderChange }: { onGenderChange: (v: string) => void }) => (
    <div data-testid="filters">
      <button type="button" onClick={() => onGenderChange('male')}>
        Выбрать мужской пол
      </button>
    </div>
  ),
}))

describe('FavoritesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('рендерит хедер, фильтры, футер и карточки избранного', () => {
    render(
      <MemoryRouter>
        <FavoritesPage favorites={favoriteCardsMock} />
      </MemoryRouter>
    )

    expect(screen.getByTestId('header')).toBeInTheDocument()
    expect(screen.getByTestId('filters')).toBeInTheDocument()
    expect(screen.getByTestId('footer')).toBeInTheDocument()
    expect(screen.getAllByText('Виктория').length).toBeGreaterThan(0)
  })

  it('показывает пустое состояние и кнопку «Вернуться в каталог», если карточек нет', () => {
    render(
      <MemoryRouter>
        <FavoritesPage favorites={[]} />
      </MemoryRouter>
    )

    expect(screen.getByText(/в избранном пока ничего нет/i)).toBeInTheDocument()
    const button = screen.getByRole('button', { name: /вернуться в каталог/i })
    expect(button).toBeInTheDocument()

    fireEvent.click(button)
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('рендерит переданный список карточек', () => {
    const oneCard = [favoriteCardsMock[0]]
    render(
      <MemoryRouter>
        <FavoritesPage favorites={oneCard} />
      </MemoryRouter>
    )

    expect(screen.getByText('Виктория')).toBeInTheDocument()
  })

  it('показывает заглушку «Ничего не найдено» и кнопку сброса, если фильтры отсекли все карточки', () => {
    render(
      <MemoryRouter>
        <FavoritesPage favorites={favoriteCardsMock} />
      </MemoryRouter>
    )

    // Фильтр по полу сейчас отсекает всё, т.к. в UserCardFullProps нет gender.
    fireEvent.click(screen.getByRole('button', { name: /выбрать мужской пол/i }))

    expect(screen.getByText(/ничего не найдено по выбранным фильтрам/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /сбросить фильтры/i })).toBeInTheDocument()
  })
})
