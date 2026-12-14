import { useMemo } from 'react'
import type { User } from '@/shared/types'
import { categories } from '@/entities/categories/model/categories'
import { getSubcategoriesByCategoryId } from '@/entities/categories/lib/categoryUtils'
import { cities } from '@/entities/city'
import { AvatarPicker } from '@/components/ui/AvatarPicker/AvatarPicker'
import { Button } from '@/components/ui/Button'
import { DateInput } from '@/components/ui/DateInput'
import { Input } from '@/components/ui/Input'
import { Select, type SelectOption } from '@/components/ui/Select'
import styles from './RegisterProfileStep.module.css'

const CITY_OPTIONS: readonly SelectOption[] = cities.map((city) => ({
  value: city.id,
  label: city.name,
}))

const CATEGORY_OPTIONS: readonly SelectOption[] = categories.map((category) => ({
  value: category.id,
  label: category.name,
}))

const GENDER_OPTIONS: readonly SelectOption[] = [
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
]

export interface RegisterProfileStepProps {
  avatar?: string | null
  name: string
  birthDate: string
  gender: User['gender'] | ''
  cityId: string
  learningCategoryId: string
  learningSubcategoryId: string

  onAvatarChange: (file: File) => void
  onNameChange: (value: string) => void
  onBirthDateChange: (value: string) => void
  onGenderChange: (value: User['gender'] | '') => void
  onCityChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSubcategoryChange: (value: string) => void

  onBack: () => void
  onNext: () => void
}

export const RegisterProfileStep = ({
  avatar,
  name,
  birthDate,
  gender,
  cityId,
  learningCategoryId,
  learningSubcategoryId,
  onAvatarChange,
  onNameChange,
  onBirthDateChange,
  onGenderChange,
  onCityChange,
  onCategoryChange,
  onSubcategoryChange,
  onBack,
  onNext,
}: RegisterProfileStepProps) => {
  const subcategoryOptions = useMemo<readonly SelectOption[]>(() => {
    if (!learningCategoryId) {
      return []
    }

    return getSubcategoriesByCategoryId(learningCategoryId).map((subcategory) => ({
      value: subcategory.id,
      label: subcategory.name,
    }))
  }, [learningCategoryId])

  const handleCategoryChange = (categoryId: string) => {
    onCategoryChange(categoryId)

    if (learningSubcategoryId) {
      const allowed = getSubcategoriesByCategoryId(categoryId).some(
        (subcategory) => subcategory.id === learningSubcategoryId,
      )

      if (!allowed) {
        onSubcategoryChange('')
      }
    }
  }

  return (
    <section className={styles.step}>
      <div className={styles.avatarWrapper}>
        <AvatarPicker image={avatar ?? undefined} onChange={onAvatarChange} />
      </div>

      <div className={styles.fields}>
        <Input label="Имя" placeholder="Введите ваше имя" value={name} onChange={onNameChange} />

        <div className={styles.row}>
          <DateInput
            label="Дата рождения"
            placeholder="дд.мм.гггг"
            value={birthDate}
            onChange={onBirthDateChange}
          />

          <Select
            label="Пол"
            placeholder="Не указан"
            options={GENDER_OPTIONS}
            value={gender}
            onChange={(value) => onGenderChange(value as User['gender'] | '')}
          />
        </div>

        <Select
          label="Город"
          placeholder="Не указан"
          options={CITY_OPTIONS}
          value={cityId}
          onChange={onCityChange}
        />

        <Select
          label="Категория навыка, которому хотите научиться"
          placeholder="Выберите категорию"
          options={CATEGORY_OPTIONS}
          value={learningCategoryId}
          onChange={handleCategoryChange}
        />

        <Select
          label="Подкатегория навыка, которому хотите научиться"
          placeholder="Выберите подкатегорию"
          options={subcategoryOptions}
          value={learningSubcategoryId}
          onChange={onSubcategoryChange}
        />
      </div>

      <div className={styles.actions}>
        <Button variant="outline" type="button" onClick={onBack}>
          Назад
        </Button>
        <Button variant="primary" type="button" onClick={onNext}>
          Продолжить
        </Button>
      </div>
    </section>
  )
}
