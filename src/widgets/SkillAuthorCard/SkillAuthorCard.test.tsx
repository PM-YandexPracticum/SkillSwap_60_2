import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SkillAuthorCard } from './SkillAuthorCard'

const renderCard = (props: Partial<React.ComponentProps<typeof SkillAuthorCard>> = {}) =>
  render(
    <SkillAuthorCard
      userCard={<div data-testid="user-card">UserCard</div>}
      about="Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое."
      canTeach={[
        { label: 'Музыка и звук', categoryId: 'art' },
        { label: 'Видеомонтаж', categoryId: 'art' },
      ]}
      wantsToLearn={[
        { label: 'Тайм-менеджмент', categoryId: 'business' },
        { label: 'Медитация', categoryId: 'health' },
      ]}
      {...props}
    />,
  )

describe('SkillAuthorCard', () => {
  describe('базовый рендер', () => {
    it('рендерит userCard', () => {
      renderCard()
      expect(screen.getByTestId('user-card')).toBeInTheDocument()
    })

    it('рендерит about', () => {
      renderCard()
      expect(
        screen.getByText(
          'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое.',
        ),
      ).toBeInTheDocument()
    })

    it('не рендерит about, если не передан', () => {
      renderCard({ about: undefined })
      expect(screen.queryByText(/Привет! Люблю ритм/)).not.toBeInTheDocument()
    })

    it('рендерит заголовки секций', () => {
      renderCard()
      expect(screen.getByText('Может научить:')).toBeInTheDocument()
      expect(screen.getByText('Хочет научиться:')).toBeInTheDocument()
    })
  })

  describe('canTeach', () => {
    it('рендерит теги', () => {
      renderCard()
      expect(screen.getByText('Музыка и звук')).toBeInTheDocument()
      expect(screen.getByText('Видеомонтаж')).toBeInTheDocument()
    })

    it('проставляет data-category', () => {
      renderCard({
        canTeach: [{ label: 'Музыка и звук', categoryId: 'art' }],
      })
      expect(screen.getByText('Музыка и звук')).toHaveAttribute('data-category', 'art')
    })

    it('поддерживает строки как SkillTag', () => {
      renderCard({ canTeach: ['Строковый тег'] })
      expect(screen.getByText('Строковый тег')).toBeInTheDocument()
    })

    it('не рендерит секцию, если массив пуст', () => {
      renderCard({ canTeach: [] })
      expect(screen.queryByText('Может научить:')).not.toBeInTheDocument()
    })
  })

  describe('wantsToLearn', () => {
    it('рендерит теги', () => {
      renderCard()
      expect(screen.getByText('Тайм-менеджмент')).toBeInTheDocument()
      expect(screen.getByText('Медитация')).toBeInTheDocument()
    })

    it('проставляет data-category', () => {
      renderCard({
        wantsToLearn: [{ label: 'Медитация', categoryId: 'health' }],
      })
      expect(screen.getByText('Медитация')).toHaveAttribute('data-category', 'health')
    })

    it('поддерживает строки', () => {
      renderCard({ wantsToLearn: ['Строковый тег'] })
      expect(screen.getByText('Строковый тег')).toBeInTheDocument()
    })

    it('не рендерит секцию, если массив пуст', () => {
      renderCard({ wantsToLearn: [] })
      expect(screen.queryByText('Хочет научиться:')).not.toBeInTheDocument()
    })

    it('показывает все теги, если их <= maxLearnTags', () => {
      renderCard({
        wantsToLearn: [{ label: 'Тег 1' }, { label: 'Тег 2' }],
      })
      expect(screen.getByText('Тег 1')).toBeInTheDocument()
      expect(screen.getByText('Тег 2')).toBeInTheDocument()
      expect(screen.queryByText(/^\+\d+$/)).not.toBeInTheDocument()
    })

    it('показывает первые 2 и +N при превышении', () => {
      renderCard({
        wantsToLearn: [
          { label: 'Тег 1' },
          { label: 'Тег 2' },
          { label: 'Тег 3' },
          { label: 'Тег 4' },
          { label: 'Тег 5' },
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
        wantsToLearn: [{ label: 'Тег 1' }, { label: 'Тег 2' }, { label: 'Тег 3' }],
      })
      expect(screen.getByText('Тег 1')).toBeInTheDocument()
      expect(screen.queryByText('Тег 2')).not.toBeInTheDocument()
      expect(screen.getByText('+2')).toBeInTheDocument()
    })

    it('+N имеет aria-label', () => {
      renderCard({
        wantsToLearn: [{ label: 'Тег 1' }, { label: 'Тег 2' }, { label: 'Тег 3' }],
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
