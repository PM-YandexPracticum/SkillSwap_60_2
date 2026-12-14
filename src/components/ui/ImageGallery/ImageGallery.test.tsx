import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ImageGallery } from './ImageGallery'

describe('ImageGallery', () => {
  describe('Рендеринг в зависимости от количества фото', () => {
    it('не рендерится при пустом массиве', () => {
      const { container } = render(<ImageGallery images={[]} />)
      expect(container.firstChild).toBeNull()
    })

    it('рендерит одно фото без миниатюр и стрелок', () => {
      render(<ImageGallery images={['photo1.jpg']} />)

      const mainImage = screen.getByAltText(/Фото 1 из 1/i)
      expect(mainImage).toBeInTheDocument()

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(0)

      const arrows = screen.queryAllByRole('button', { name: /Предыдущее|Следующее/i })
      expect(arrows).toHaveLength(0)
    })

    it('рендерит 2 фото с 1 миниатюрой и стрелками', () => {
      render(<ImageGallery images={['photo1.jpg', 'photo2.jpg']} />)

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(1)

      const arrows = screen.queryAllByRole('button', { name: /Предыдущее|Следующее/i })
      expect(arrows).toHaveLength(2)
    })

    it('рендерит 3 фото с 2 миниатюрами без счётчика', () => {
      render(<ImageGallery images={['photo1.jpg', 'photo2.jpg', 'photo3.jpg']} />)

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(2)

      const counter = screen.queryByText(/\+\d+/)
      expect(counter).not.toBeInTheDocument()
    })

    it('рендерит 5 фото с 3 миниатюрами и счётчиком', () => {
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']} />)

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(3)

      const counter = screen.getByText('+1')
      expect(counter).toBeInTheDocument()
    })
  })

  describe('Переключение фото', () => {
    it('переключает фото при клике на миниатюру', () => {
      const handleChange = vi.fn()
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg']} onImageChange={handleChange} />)

      // клик на миниатюру с фото 2
      const secondThumbnail = screen.getByRole('button', { name: /Перейти к фото 2/i })
      fireEvent.click(secondThumbnail)

      expect(handleChange).toHaveBeenCalledWith(1)
    })

    it('переключает фото вперёд при клике на правую стрелку', () => {
      const handleChange = vi.fn()
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg']} onImageChange={handleChange} />)

      const nextButton = screen.getByRole('button', { name: /Следующее изображение/i })
      fireEvent.click(nextButton)

      expect(handleChange).toHaveBeenCalledWith(1)
    })

    it('переключает фото назад при клике на левую стрелку', () => {
      const handleChange = vi.fn()
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg']} onImageChange={handleChange} />)

      // вперёд
      const nextButton = screen.getByRole('button', { name: /Следующее изображение/i })
      fireEvent.click(nextButton)

      // назад
      const prevButton = screen.getByRole('button', { name: /Предыдущее изображение/i })
      fireEvent.click(prevButton)

      // с индексом 1, потом с индексом 0
      expect(handleChange).toHaveBeenCalledWith(1)
      expect(handleChange).toHaveBeenCalledWith(0)
    })
  })
})
