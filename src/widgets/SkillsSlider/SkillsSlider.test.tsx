import { fireEvent, render, screen } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { store } from '@/store'
import type { UserCardFullProps } from '../../components/UserCardFull'
import { SkillsSlider } from './SkillsSlider'

const renderSlider = (element: React.ReactNode) =>
  render(
    <Provider store={store}>
      <MemoryRouter>{element}</MemoryRouter>
    </Provider>,
  )

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    class ResizeObserverMock {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', ResizeObserverMock)
  }
})

const mockCards: UserCardFullProps[] = [
  {
    id: 'u1',
    name: 'Иван',
    avatarUrl: '/avatars/ivan.jpg',
    location: 'Санкт-Петербург, 34 года',
    teachSkills: [{ id: 's1', name: 'Игра на барабанах', categoryId: 'art' }],
    learnSubcategories: [{ id: 'music', name: 'Музыка и звук', categoryId: 'art' }],
    likeCount: 5,
    isLiked: false,
  },
  {
    id: 'u2',
    name: 'Анна',
    avatarUrl: '/avatars/anna.jpg',
    location: 'Казань, 27 лет',
    teachSkills: [{ id: 's2', name: 'Фотография', categoryId: 'art' }],
    learnSubcategories: [{ id: 'english', name: 'Английский', categoryId: 'languages' }],
    likeCount: 2,
    isLiked: true,
  },
]

describe('SkillsSlider', () => {
  it('рендерит карточки и обе кнопки навигации', () => {
    renderSlider(<SkillsSlider cards={mockCards} />)

    expect(screen.getByRole('button', { name: 'Прокрутить влево' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Прокрутить вправо' })).toBeInTheDocument()
  })

  it('активирует левую кнопку при прокрутке и вызывает scrollBy в обе стороны', () => {
    const scrollByMock = vi.fn()
    Object.defineProperty(HTMLElement.prototype, 'scrollBy', {
      configurable: true,
      value: scrollByMock,
    })

    renderSlider(<SkillsSlider cards={mockCards} scrollStep={300} />)

    const track = screen.getByLabelText('Слайдер похожих карточек')
    Object.defineProperty(track, 'scrollWidth', { configurable: true, value: 900 })
    Object.defineProperty(track, 'clientWidth', { configurable: true, value: 400 })
    Object.defineProperty(track, 'scrollLeft', { configurable: true, value: 200 })

    fireEvent.scroll(track)

    const prevButton = screen.getByRole('button', { name: 'Прокрутить влево' })
    const nextButton = screen.getByRole('button', { name: 'Прокрутить вправо' })

    expect(prevButton).toBeEnabled()
    expect(nextButton).toBeEnabled()

    fireEvent.click(nextButton)
    expect(scrollByMock).toHaveBeenLastCalledWith({ left: 300, behavior: 'smooth' })

    fireEvent.click(prevButton)
    expect(scrollByMock).toHaveBeenLastCalledWith({ left: -300, behavior: 'smooth' })
  })
})