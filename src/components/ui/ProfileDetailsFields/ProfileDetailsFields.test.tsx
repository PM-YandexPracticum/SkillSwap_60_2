import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ProfileDetailsFields, type ProfileDetailsValue } from './index'

const profile: ProfileDetailsValue = {
  email: 'maria@example.com',
  name: 'Мария',
  birthDate: '1995-10-28',
  gender: 'female',
  cityId: 'moscow',
  aboutMe: 'Люблю учиться новому',
}

describe('ProfileDetailsFields', () => {
  it('displays the profile using the date and city formats shown to the user', () => {
    render(<ProfileDetailsFields value={profile} onChange={vi.fn()} />)

    expect(screen.getByLabelText('Почта')).toHaveValue(profile.email)
    expect(screen.getByLabelText('Имя')).toHaveValue(profile.name)
    expect(screen.getByLabelText('Дата рождения')).toHaveValue('28.10.1995')
    expect(screen.getByLabelText('Пол')).toHaveValue('Женский')
    expect(screen.getByLabelText('Город')).toHaveValue('Москва')
    expect(screen.getByLabelText('О себе')).toHaveValue(profile.aboutMe)
  })

  it('emits city IDs and editable text while preserving the other profile fields', () => {
    const onChange = vi.fn()
    render(<ProfileDetailsFields value={profile} onChange={onChange} />)

    fireEvent.change(screen.getByLabelText('О себе'), { target: { value: 'Учу фотографии' } })
    expect(onChange).toHaveBeenLastCalledWith({ ...profile, aboutMe: 'Учу фотографии' })

    fireEvent.focus(screen.getByRole('combobox', { name: 'Город' }))
    fireEvent.click(screen.getByRole('option', { name: 'Казань' }))
    expect(onChange).toHaveBeenLastCalledWith({ ...profile, cityId: 'kazan' })
  })

  it('passes the updated birth date in ISO format and restores focus to the field', () => {
    const onChange = vi.fn()
    render(<ProfileDetailsFields value={profile} onChange={onChange} />)

    const birthDate = screen.getByLabelText('Дата рождения')
    fireEvent.keyDown(birthDate, { key: 'Enter' })
    const calendar = within(screen.getByRole('dialog', { name: 'Выбор даты' }))

    fireEvent.click(calendar.getByRole('button', { name: /29 октября 1995/ }))
    fireEvent.click(calendar.getByRole('button', { name: 'Выбрать' }))

    expect(onChange).toHaveBeenLastCalledWith({ ...profile, birthDate: '1995-10-29' })
    expect(birthDate).toHaveFocus()
  })
})
