import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ImageGallery } from './ImageGallery'

vi.mock('../../shared/assets/icons/ArrowLeft.svg', () => ({ default: 'arrow-left-mock' }))
vi.mock('../../shared/assets/icons/ArrowRight.svg', () => ({ default: 'arrow-right-mock' }))

describe('ImageGallery', () => {
  describe('Рендеринг в зависимости от количества фото', () => {
    it('рендерит одно фото без миниатюр и стрелок', () => {
      render(<ImageGallery images={['photo1.jpg']} />)

      const mainImage = screen.getByAltText(/Фото 1 из 1/i)
      expect(mainImage).toBeInTheDocument()
      expect(mainImage).toHaveAttribute('src', 'photo1.jpg')

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(0)

      const arrows = screen.queryAllByRole('button', { name: /Cледующее|Предыдущее/i })
      expect(arrows).toHaveLength(0)
    })

    it('рендерит 2 фото с 1 миниатюрой и стрелками', () => {
      render(<ImageGallery images={['1.jpg', '2.jpg']} />)

      const mainImage = screen.getByAltText(/Фото 1 из 2/i)
      expect(mainImage).toHaveAttribute('src', '1.jpg')

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(1) // Пропускает 0, берёт 1

      const arrows = screen.queryAllByRole('button', { name: /Cледующее|Предыдущее/i })
      expect(arrows).toHaveLength(2)

      const counter = screen.queryByText(/\+\d+/)
      expect(counter).not.toBeInTheDocument()
    })

    it('рендерит 3 фото с 2 миниатюрами без счётчика', () => {
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg']} />)

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(2)

      const counter = screen.queryByText(/\+\d+/)
      expect(counter).not.toBeInTheDocument()
    })

    it('рендерит 5 фото с 3 миниатюрами и счётчиком +1', () => {
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']} />)

      const thumbnails = screen.queryAllByRole('button', { name: /Перейти к фото/i })
      expect(thumbnails).toHaveLength(3)

      const counter = screen.getByText('+1')
      expect(counter).toBeInTheDocument()
    })
  })

  describe('Переключение фото и колбэки', () => {
    it('вызывает onImageChange и обновляет основное фото при клике на миниатюру', () => {
      const handleChange = vi.fn()
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg']} onImageChange={handleChange} />)

      const secondThumbnail = screen.getByRole('button', { name: /Перейти к фото 2/i })
      fireEvent.click(secondThumbnail)

      expect(handleChange).toHaveBeenCalledWith(1)

      const updatedMainImage = screen.getByAltText(/Фото 2 из 3/i)
      expect(updatedMainImage).toHaveAttribute('src', '2.jpg')
    })

    it('переключает фото вперёд при клике на кнопку с ariaLabel "Предыдущее изображение" (согласно коду: onClick={handleNext})', () => {
      const handleChange = vi.fn()
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg']} onImageChange={handleChange} />)

      const nextButton = screen.getByRole('button', { name: /Предыдущее изображение/i })
      fireEvent.click(nextButton)

      expect(handleChange).toHaveBeenCalledWith(1)
    })

    it('переключает фото назад при клике на кнопку с ariaLabel "Cледующее изображение" (согласно коду: onClick={handlePrev})', () => {
      const handleChange = vi.fn()
      render(<ImageGallery images={['1.jpg', '2.jpg', '3.jpg']} onImageChange={handleChange} />)

      const nextButton = screen.getByRole('button', { name: /Предыдущее изображение/i })
      fireEvent.click(nextButton)
      expect(handleChange).toHaveBeenNthCalledWith(1, 1)

      const prevButton = screen.getByRole('button', { name: /Cледующее изображение/i })
      fireEvent.click(prevButton)

      expect(handleChange).toHaveBeenNthCalledWith(2, 0)
    })
  })

  describe('Состояния disabled у стрелок', () => {
    it('блокирует кнопку "Cледующее изображение" (handlePrev) на первом фото', () => {
      render(<ImageGallery images={['1.jpg', '2.jpg']} />)

      const prevButton = screen.getByRole('button', { name: /Cледующее изображение/i })
      expect(prevButton).toBeDisabled()
    })

    it('блокирует кнопку "Предыдущее изображение" (handleNext) на последнем фото', () => {
      render(<ImageGallery images={['1.jpg', '2.jpg']} />)

      const nextButton = screen.getByRole('button', { name: /Предыдущее изображение/i })
      fireEvent.click(nextButton)

      const updatedNextButton = screen.getByRole('button', { name: /Предыдущее изображение/i })
      expect(updatedNextButton).toBeDisabled()
    })
  })
})
