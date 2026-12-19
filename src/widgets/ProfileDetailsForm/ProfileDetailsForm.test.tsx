import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { ProfileDetailsForm } from './ProfileDetailsForm'

describe('ProfileDetailsForm', () => {
  it('вызывает onSubmit с личными данными без пароля, если пароль не заполнен', () => {
    const onSubmit = vi.fn()
    render(<ProfileDetailsForm onSubmit={onSubmit} />)

    fireEvent.click(screen.getByRole('button', { name: /сохранить/i }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    const submitted = onSubmit.mock.calls[0][0]
    expect(submitted).not.toHaveProperty('newPassword')
    expect(submitted).toMatchObject({
      email: '',
      name: '',
      birthDate: '',
      cityId: '',
      gender: '',
      aboutMe: '',
    })
  })

  it('передаёт актуальные значения полей при отправке', () => {
    const onSubmit = vi.fn()
    render(<ProfileDetailsForm onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText(/почта/i), { target: { value: 'test@mail.ru' } })
    fireEvent.change(screen.getByLabelText(/имя/i), { target: { value: 'Иван' } })
    fireEvent.click(screen.getByRole('button', { name: /сохранить/i }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'test@mail.ru',
        name: 'Иван',
      })
    )
  })

  it('передаёт newPassword, если пользователь раскрыл поле и ввёл пароль', () => {
    const onSubmit = vi.fn()
    render(<ProfileDetailsForm onSubmit={onSubmit} />)

    fireEvent.click(screen.getByRole('button', { name: /изменить пароль/i }))

    const passwordInput = screen.getByLabelText(/новый пароль/i)
    fireEvent.change(passwordInput, { target: { value: 'secret123' } })
    fireEvent.click(screen.getByRole('button', { name: /сохранить/i }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ newPassword: 'secret123' })
    )
  })

  it('не передаёт newPassword, если поле раскрыли, но пароль не ввели', () => {
    const onSubmit = vi.fn()
    render(<ProfileDetailsForm onSubmit={onSubmit} />)

    fireEvent.click(screen.getByRole('button', { name: /изменить пароль/i }))
    fireEvent.click(screen.getByRole('button', { name: /сохранить/i }))

    const submitted = onSubmit.mock.calls[0][0]
    expect(submitted).not.toHaveProperty('newPassword')
  })
})
