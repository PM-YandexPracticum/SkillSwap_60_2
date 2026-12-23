import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { UserCardFull } from './UserCardFull'

vi.mock('@/shared/hooks/useFavorite', () => ({
  useFavorite: () => ({ isLiked: false, handleToggle: vi.fn() }),
}))

describe('UserCardFull', () => {
  const baseProps = {
    id: 'u1',
    name: 'Иван',
    avatarUrl: '/avatars/ivan.jpg',
    location: 'Санкт-Петербург, 34 года',
    teachSkills: [{ id: 's1', name: 'Игра на барабанах', categoryId: 'art' }],
    learnSubcategories: [
      { id: 'time-management', name: 'Тайм менеджмент', categoryId: 'business' },
      { id: 'yoga-and-meditation', name: 'Медитация', categoryId: 'health' },
      { id: 'cooking', name: 'Приготовление еды', categoryId: 'home' },
      { id: 'english', name: 'Английский', categoryId: 'languages' },
    ],
    likeCount: 5,
    isLiked: false,
  }

  it('рендерит данные пользователя, блоки навыков и ограничивает список двумя тегами со счётчиком +N', () => {
    render(<UserCardFull {...baseProps} />)

    expect(screen.getByText('Иван')).toBeInTheDocument()
    expect(screen.getByText('Санкт-Петербург, 34 года')).toBeInTheDocument()
    expect(screen.getByText('Может научить:')).toBeInTheDocument()
    expect(screen.getByText('Игра на барабанах')).toBeInTheDocument()

    expect(screen.getByText('Хочет научиться:')).toBeInTheDocument()
    expect(screen.getByText('Тайм менеджмент')).toBeInTheDocument()
    expect(screen.getByText('Медитация')).toBeInTheDocument()
    expect(screen.queryByText('Приготовление еды')).not.toBeInTheDocument()
    expect(screen.getByText('+2')).toBeInTheDocument()
  })

  it('не показывает счётчик +N, если тегов 2 или меньше', () => {
    render(
      <UserCardFull
        {...baseProps}
        learnSubcategories={baseProps.learnSubcategories.slice(0, 2)}
      />,
    )

    expect(screen.queryByText(/^\+\d+$/)).not.toBeInTheDocument()
  })

  it('обновляет лайк по клику и вызывает onLikeChange и onDetailsClick', () => {
    const onLikeChange = vi.fn()
    const onDetailsClick = vi.fn()

    render(
      <UserCardFull
        {...baseProps}
        onLikeChange={onLikeChange}
        onDetailsClick={onDetailsClick}
      />,
    )

    const likeButton = screen.getByRole('button', { name: /поставить лайк, сейчас 5/i })
    fireEvent.click(likeButton)

    expect(onLikeChange).toHaveBeenCalledWith(true)
    expect(screen.getByText('6')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }))
    expect(onDetailsClick).toHaveBeenCalledWith('u1')
  })
})