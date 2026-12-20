import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { RegisterSkillStep, type RegisterSkillStepValue } from '..'

function renderStep(initialValue?: Partial<RegisterSkillStepValue>) {
  const user = userEvent.setup()
  const onBack = vi.fn()
  const onComplete = vi.fn()

  function ControlledStep() {
    const [value, setValue] = useState<RegisterSkillStepValue>({
      title: '',
      description: '',
      categoryId: '',
      subcategoryId: '',
      images: [],
      ...initialValue,
    })

    return (
      <RegisterSkillStep
        value={value}
        onChange={setValue}
        onBack={onBack}
        onComplete={onComplete}
      />
    )
  }

  return { ...render(<ControlledStep />), user, onBack, onComplete }
}

describe('RegisterSkillStep', () => {
  it('filters subcategories and resets the selection when the category changes', async () => {
    const { user, onComplete } = renderStep()
    const category = screen.getByRole('combobox', { name: 'Категория навыка' })
    const subcategory = screen.getByRole('combobox', { name: 'Подкатегория навыка' })

    await user.click(subcategory)
    await user.click(screen.getByRole('option', { name: 'Фотография' }))
    expect(category).toHaveValue('Творчество и искусство')
    await user.click(category)
    await user.click(screen.getByRole('option', { name: 'Бизнес и карьера' }))
    await user.click(subcategory)
    expect(screen.queryByRole('option', { name: 'Английский' })).not.toBeInTheDocument()

    await user.keyboard('{ArrowDown}{Enter}')
    expect(subcategory).toHaveValue('Управление командой')
    expect(onComplete).not.toHaveBeenCalled()

    await user.click(category)
    await user.click(screen.getByRole('option', { name: 'Иностранные языки' }))
    expect(subcategory).toHaveValue('')
    await user.click(subcategory)
    expect(screen.getByRole('option', { name: 'Английский' })).toBeVisible()
  })

  it('displays selected images and calls the corresponding navigation handlers', async () => {
    const { container, user, onBack, onComplete } = renderStep()
    const imageInput = container.querySelector<HTMLInputElement>('input[type="file"]')
    if (!imageInput) throw new Error('Image input was not rendered')

    await user.type(screen.getByLabelText(/название навыка/i), 'Игра на гитаре')

    await user.click(screen.getByRole('combobox', { name: 'Категория навыка' }))
    await user.click(screen.getByRole('option', { name: 'Творчество и искусство' }))

    await user.click(screen.getByRole('combobox', { name: 'Подкатегория навыка' }))
    await user.click(screen.getByRole('option', { name: 'Фотография' }))

    await user.type(
      screen.getByPlaceholderText(/коротко опишите/i),
      'Научу основам игры',
    )

    await user.upload(imageInput, new File(['mock'], 'skill.png', { type: 'image/png' }))
    expect(screen.getByText('skill.png')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Удалить файл skill.png' }))
    expect(screen.queryByText('skill.png')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Назад' }))
    expect(onBack).toHaveBeenCalledTimes(1)
    expect(onComplete).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Продолжить' }))
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('показывает ошибки обязательных полей и не вызывает onComplete', async () => {
    const { user, onComplete } = renderStep()

    await user.click(screen.getByRole('button', { name: 'Продолжить' }))

    expect(await screen.findByText(/введите название навыка/i)).toBeInTheDocument()
    expect(screen.getByText(/выберите категорию/i)).toBeInTheDocument()
    expect(screen.getByText(/выберите подкатегорию/i)).toBeInTheDocument()
    expect(screen.getByText(/введите описание/i)).toBeInTheDocument()
    expect(onComplete).not.toHaveBeenCalled()
  })

  it('показывает ошибку, если подкатегория не относится к выбранной категории', async () => {
    const { user, onComplete } = renderStep({
      title: 'Навык',
      description: 'Описание',
      categoryId: 'business',
      subcategoryId: 'photography',
    })

    await user.click(screen.getByRole('button', { name: 'Продолжить' }))

    expect(
      await screen.findByText(/подкатегория не относится к выбранной категории/i),
    ).toBeInTheDocument()
    expect(onComplete).not.toHaveBeenCalled()
  })
})
