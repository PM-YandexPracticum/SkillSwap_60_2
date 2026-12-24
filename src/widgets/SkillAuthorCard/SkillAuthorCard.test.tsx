import { describe, it, expect } from 'vitest'
import { vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SkillAuthorCard } from '@/widgets/SkillAuthorCard'
import type { SkillTagItem } from '@/entities/categories/model/types'

vi.mock('@/shared/hooks/useFavorite', () => ({
  useFavorite: () => ({ isLiked: false, likeCount: 0, handleToggle: vi.fn() }),
}))

const teachSkills: SkillTagItem[] = [
  { id: 'music-and-sound', name: 'Музыка и звук', categoryId: 'art' },
]

const learnSubcategories: SkillTagItem[] = [
  { id: 'time-management', name: 'Тайм-менеджмент', categoryId: 'business' },
  { id: 'mindfulness', name: 'Осознанность', categoryId: 'health' },
]

const renderCard = (props: Partial<React.ComponentProps<typeof SkillAuthorCard>> = {}) =>
  render(
    <SkillAuthorCard
      id="u1"
      name="Иван"
      avatarUrl="/avatars/ivan.jpg"
      location="Санкт-Петербург, 36 лет"
      about="Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое."
      teachSkills={teachSkills}
      learnSubcategories={learnSubcategories}
      {...props}
    />,
  )

describe('SkillAuthorCard', () => {
  describe('базовый рендер', () => {
    it('рендерит UserCardUI с именем и локацией', () => {
      renderCard()
      expect(screen.getByText('Иван')).toBeInTheDocument()
      expect(screen.getByText('Санкт-Петербург, 36 лет')).toBeInTheDocument()
    })

    it('рендерит about', () => {
      renderCard()
      expect(screen.getByText(/Привет! Люблю ритм/)).toBeInTheDocument()
    })

    it('не рендерит about, если он не передан', () => {
      renderCard({ about: undefined })
      expect(screen.queryByText(/Привет! Люблю ритм/)).not.toBeInTheDocument()
    })

    it('рендерит оба заголовка', () => {
      renderCard()
      expect(screen.getByText('Может научить')).toBeInTheDocument()
      expect(screen.getByText('Хочет научиться')).toBeInTheDocument()
    })
  })

  describe('teachSkills', () => {
    it('рендерит теги по name', () => {
      renderCard()
      expect(screen.getByText('Музыка и звук')).toBeInTheDocument()
    })

    it('проставляет data-category', () => {
      renderCard()
      expect(screen.getByText('Музыка и звук')).toHaveAttribute('data-category', 'art')
    })

    it('не рендерит секцию при пустом массиве', () => {
      renderCard({ teachSkills: [] })
      expect(screen.queryByText('Может научить')).not.toBeInTheDocument()
    })
  })

  describe('learnSubcategories', () => {
    it('рендерит теги по name', () => {
      renderCard()
      expect(screen.getByText('Тайм-менеджмент')).toBeInTheDocument()
      expect(screen.getByText('Осознанность')).toBeInTheDocument()
    })

    it('проставляет data-category', () => {
      renderCard()
      expect(screen.getByText('Осознанность')).toHaveAttribute('data-category', 'health')
    })

    it('не рендерит секцию при пустом массиве', () => {
      renderCard({ learnSubcategories: [] })
      expect(screen.queryByText('Хочет научиться')).not.toBeInTheDocument()
    })

    it('показывает все теги, если их <= maxLearnTags', () => {
      renderCard()
      expect(screen.queryByText(/^\+\d+$/)).not.toBeInTheDocument()
    })

    it('показывает первые 2 и +N при превышении', () => {
      renderCard({
        learnSubcategories: [
          { id: '1', name: 'Тег 1', categoryId: 'art' },
          { id: '2', name: 'Тег 2', categoryId: 'art' },
          { id: '3', name: 'Тег 3', categoryId: 'art' },
          { id: '4', name: 'Тег 4', categoryId: 'art' },
          { id: '5', name: 'Тег 5', categoryId: 'art' },
        ],
      })
      expect(screen.getByText('Тег 1')).toBeInTheDocument()
      expect(screen.getByText('Тег 2')).toBeInTheDocument()
      expect(screen.queryByText('Тег 3')).not.toBeInTheDocument()
      expect(screen.getByText('+3')).toBeInTheDocument()
    })

    it('учитывает maxLearnTags', () => {
      renderCard({
        maxLearnTags: 1,
        learnSubcategories: [
          { id: '1', name: 'Тег 1', categoryId: 'art' },
          { id: '2', name: 'Тег 2', categoryId: 'art' },
        ],
      })
      expect(screen.getByText('Тег 1')).toBeInTheDocument()
      expect(screen.queryByText('Тег 2')).not.toBeInTheDocument()
      expect(screen.getByText('+1')).toBeInTheDocument()
    })

    it('+N имеет aria-label', () => {
      renderCard({
        learnSubcategories: [
          { id: '1', name: 'Тег 1', categoryId: 'art' },
          { id: '2', name: 'Тег 2', categoryId: 'art' },
          { id: '3', name: 'Тег 3', categoryId: 'art' },
        ],
      })
      expect(screen.getByLabelText('Ещё 1')).toHaveTextContent('+1')
    })
  })

  describe('className', () => {
    it('применяет внешний класс', () => {
      const { container } = renderCard({ className: 'my-class' })
      expect(container.firstElementChild).toHaveClass('my-class')
    })
  })
})
