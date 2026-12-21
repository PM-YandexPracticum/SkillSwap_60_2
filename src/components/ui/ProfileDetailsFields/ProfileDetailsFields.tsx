import type { ReactNode } from 'react'
import { cities } from '@/entities/city'
import pencil from '@/shared/assets/icons/pencil.svg'
import type { User } from '@/shared/types'
import { DateInput } from '../DateInput'
import { Input } from '../Input'
import { Select, type SelectOption } from '../Select'
import { Textarea } from '../Textarea'
import styles from './ProfileDetailsFields.module.css'

export type ProfileDetailsValue = Pick<
  User,
  'email' | 'name' | 'birthDate' | 'cityId' | 'aboutMe'
> & {
  gender: User['gender'] | ''
}

export interface ProfileDetailsFieldsProps {
  value: ProfileDetailsValue
  onChange: (value: ProfileDetailsValue) => void
  afterEmail?: ReactNode
}

const genderOptions = [
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
  { value: 'other', label: 'Другой' },
] as const satisfies readonly SelectOption[]

const cityOptions = cities.map(({ id, name }) => ({ value: id, label: name }))

const editIcon = <img src={pencil} alt="" width={24} height={24} />

export function ProfileDetailsFields({ value, onChange, afterEmail }: ProfileDetailsFieldsProps) {
  return (
    <div className={styles.fields}>
      <Input
        label="Почта"
        type="email"
        name="email"
        autoComplete="email"
        value={value.email}
        onChange={(email) => onChange({ ...value, email })}
        endAdornment={editIcon}
      />
      {afterEmail}
      <Input
        label="Имя"
        name="name"
        autoComplete="name"
        value={value.name}
        onChange={(name) => onChange({ ...value, name })}
        endAdornment={editIcon}
      />
      <div className={styles.row}>
        <DateInput
          label="Дата рождения"
          value={value.birthDate}
          onChange={(birthDate) => onChange({ ...value, birthDate })}
        />
        <Select
          label="Пол"
          options={genderOptions}
          value={value.gender}
          onChange={(option) => {
            const gender = genderOptions.find(({ value }) => value === option)?.value ?? ''
            onChange({ ...value, gender })
          }}
        />
      </div>
      <Select
        label="Город"
        options={cityOptions}
        value={value.cityId}
        onChange={(cityId) => onChange({ ...value, cityId })}
        searchable
      />
      <Textarea
        label="О себе"
        name="aboutMe"
        rows={4}
        value={value.aboutMe}
        onChange={(aboutMe) => onChange({ ...value, aboutMe })}
        endAdornment={editIcon}
      />
    </div>
  )
}
