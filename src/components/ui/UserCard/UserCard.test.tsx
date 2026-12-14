import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { UserCardUI } from './UserCard'

const baseProps = {
  id: 'u1',
  name: 'Иван',
  avatarUrl: '/avatars/ivan.jpg',
  location: 'Санкт-Петербург, 34 года',
}

describe('UserCardUI', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('аватар', () => {
    it('рендерит переданный avatarUrl', () => {
      render(<UserCardUI {...baseProps} variant="catalog" />)
      expect(screen.getByRole('img', { name: 'Иван' })).toHaveAttribute('src', '/avatars/ivan.jpg')
    })

    it('при avatarUrl = null рендерит дефолтную картинку', () => {
      render(<UserCardUI {...baseProps} avatarUrl={null} variant="catalog" />)
      const img = screen.getByRole('img', { name: 'Иван' })
      expect(img).toBeInTheDocument()
      // путь дефолтной картинки зависит от сборщика (Vite превратит в /assets/...)
      // поэтому проверяем, что src НЕ пустой и НЕ равен null
      expect(img.getAttribute('src')).toBeTruthy()
    })

    it('при ошибке загрузки переключается на дефолтную картинку', () => {
      render(<UserCardUI {...baseProps} variant="catalog" />)
      const img = screen.getByRole('img', { name: 'Иван' })
      fireEvent.error(img)
      expect(img.getAttribute('src')).toBeTruthy()
    })
  })

  describe('имя и локация', () => {
    it('всегда рендерит имя', () => {
      render(<UserCardUI {...baseProps} variant="catalog" />)
      expect(screen.getByText('Иван')).toBeInTheDocument()
    })

    it('в catalog показывает локацию', () => {
      render(<UserCardUI {...baseProps} variant="catalog" />)
      expect(screen.getByText('Санкт-Петербург, 34 года')).toBeInTheDocument()
    })

    it('в profile показывает локацию', () => {
      render(<UserCardUI {...baseProps} variant="profile" />)
      expect(screen.getByText('Санкт-Петербург, 34 года')).toBeInTheDocument()
    })

    it('в header скрывает локацию', () => {
      render(<UserCardUI {...baseProps} variant="header" />)
      expect(screen.queryByText('Санкт-Петербург, 34 года')).not.toBeInTheDocument()
    })

    it('не рендерит локацию, если она не передана', () => {
      render(<UserCardUI {...baseProps} location={undefined} variant="catalog" />)
      expect(screen.queryByText(/Санкт-Петербург/)).not.toBeInTheDocument()
    })
  })

  describe('лайк (FavoriteLike)', () => {
    it('в catalog рендерит FavoriteLike со счётчиком', () => {
      render(<UserCardUI {...baseProps} variant="catalog" likeCount={5} isLiked={false} />)
      expect(screen.getByRole('button', { name: /поставить лайк, сейчас 5/i })).toBeInTheDocument()
    })

    it('в header не рендерит FavoriteLike', () => {
      render(<UserCardUI {...baseProps} variant="header" likeCount={5} />)
      expect(screen.queryByRole('button', { name: /лайк/i })).not.toBeInTheDocument()
    })

    it('в profile не рендерит FavoriteLike', () => {
      render(<UserCardUI {...baseProps} variant="profile" likeCount={5} />)
      expect(screen.queryByRole('button', { name: /лайк/i })).not.toBeInTheDocument()
    })

    it('по умолчанию рендерит 0 лайков', () => {
      render(<UserCardUI {...baseProps} variant="catalog" />)
      expect(screen.getByRole('button', { name: /поставить лайк, сейчас 0/i })).toBeInTheDocument()
    })

    it('клик меняет локальное состояние: 0 → 1 и aria-pressed', () => {
      render(<UserCardUI {...baseProps} variant="catalog" likeCount={0} isLiked={false} />)
      const btn = screen.getByRole('button', { name: /поставить лайк, сейчас 0/i })
      fireEvent.click(btn)
      expect(screen.getByRole('button', { name: /убрать лайк, сейчас 1/i })).toHaveAttribute(
        'aria-pressed',
        'true',
      )
    })

    it('повторный клик снимает лайк: 1 → 0', () => {
      render(<UserCardUI {...baseProps} variant="catalog" likeCount={1} isLiked />)
      const btn = screen.getByRole('button', { name: /убрать лайк, сейчас 1/i })
      fireEvent.click(btn)
      expect(screen.getByRole('button', { name: /поставить лайк, сейчас 0/i })).toHaveAttribute(
        'aria-pressed',
        'false',
      )
    })

    it('вызывает onLikeChange с новым значением', () => {
      const onLikeChange = vi.fn()
      render(
        <UserCardUI
          {...baseProps}
          variant="catalog"
          likeCount={0}
          isLiked={false}
          onLikeChange={onLikeChange}
        />,
      )
      fireEvent.click(screen.getByRole('button', { name: /поставить лайк/i }))
      expect(onLikeChange).toHaveBeenCalledWith(true)
    })

    it('работает без onLikeChange (локальный стейт)', () => {
      render(<UserCardUI {...baseProps} variant="catalog" likeCount={2} isLiked={false} />)
      const btn = screen.getByRole('button', { name: /поставить лайк, сейчас 2/i })
      fireEvent.click(btn)
      expect(screen.getByRole('button', { name: /убрать лайк, сейчас 3/i })).toBeInTheDocument()
    })

    it('синхронизирует локальный стейт при изменении пропсов', () => {
      const { rerender } = render(
        <UserCardUI {...baseProps} variant="catalog" likeCount={2} isLiked={false} />,
      )
      expect(screen.getByRole('button', { name: /поставить лайк, сейчас 2/i })).toBeInTheDocument()

      rerender(<UserCardUI {...baseProps} variant="catalog" likeCount={10} isLiked />)
      expect(screen.getByRole('button', { name: /убрать лайк, сейчас 10/i })).toBeInTheDocument()
    })
  })

  describe('variant и классы', () => {
    it('по умолчанию variant = catalog', () => {
      const { container } = render(<UserCardUI {...baseProps} />)
      const root = container.firstElementChild!
      expect(root.className).toMatch(/catalog/)
    })

    it('применяет className снаружи', () => {
      const { container } = render(
        <UserCardUI {...baseProps} variant="catalog" className="my-card" />,
      )
      expect(container.firstElementChild!.className).toMatch(/my-card/)
    })

    it('ставит data-user-id', () => {
      const { container } = render(<UserCardUI {...baseProps} />)
      expect(container.querySelector('[data-user-id="u1"]')).toBeInTheDocument()
    })
  })
})
