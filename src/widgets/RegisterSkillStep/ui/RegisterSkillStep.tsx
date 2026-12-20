import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ImagePicker } from '@/components/ui/ImagePicker'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import {
  getSubcategoriesByCategoryId,
  getCategoryBySubcategoryId,
} from '@/entities/categories/lib/categoryUtils'
import { categories } from '@/entities/categories/model/categories'
import styles from './RegisterSkillStep.module.css'

const categoryOptions = categories.map(({ id, name }) => ({ value: id, label: name }))

export interface RegisterSkillStepValue {
  title: string
  categoryId: string
  subcategoryId: string
  description: string
  images: File[]
}

export interface RegisterSkillStepProps {
  value: RegisterSkillStepValue
  onChange: (value: RegisterSkillStepValue) => void
  onBack: () => void
  onComplete: () => void
}

interface Errors {
  title?: string
  categoryId?: string
  subcategoryId?: string
  description?: string
}

export function RegisterSkillStep({ value, onChange, onBack, onComplete }: RegisterSkillStepProps) {
  const [errors, setErrors] = useState<Errors>({})

  const subcategories = useMemo(
    () => getSubcategoriesByCategoryId(value.categoryId || null),
    [value.categoryId],
  )

  const subcategoryOptions = subcategories.map(({ id, name }) => ({ value: id, label: name }))

  const clearError = (key: keyof Errors) => {
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const validate = (): Errors => {
    const nextErrors: Errors = {}

    if (!value.title.trim()) nextErrors.title = 'Введите название навыка'
    if (!value.categoryId) nextErrors.categoryId = 'Выберите категорию'
    if (!value.subcategoryId) nextErrors.subcategoryId = 'Выберите подкатегорию'
    if (!value.description.trim()) nextErrors.description = 'Введите описание'

    if (value.categoryId && value.subcategoryId) {
      const allowed = getSubcategoriesByCategoryId(value.categoryId).some(
        (subcategory) => subcategory.id === value.subcategoryId,
      )
      if (!allowed) {
        nextErrors.subcategoryId = 'Подкатегория не относится к выбранной категории'
      }
    }

    return nextErrors
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    onComplete()
  }

  return (
    <form
      aria-label="Навык, которым вы хотите поделиться"
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
    >
      <Input
        label="Название навыка"
        placeholder="Введите название вашего навыка"
        value={value.title}
        onChange={(title) => {
          onChange({ ...value, title })
          clearError('title')
        }}
        error={errors.title}
      />

      <Select
        label="Категория навыка"
        placeholder="Выберите категорию навыка"
        options={categoryOptions}
        value={value.categoryId}
        onChange={(categoryId) => {
          if (categoryId !== value.categoryId) {
            onChange({ ...value, categoryId, subcategoryId: '' })
            clearError('categoryId')
            clearError('subcategoryId')
          }
        }}
        error={errors.categoryId}
      />

      <Select
        label="Подкатегория навыка"
        placeholder="Выберите подкатегорию навыка"
        options={subcategoryOptions}
        disabled={subcategoryOptions.length === 0}
        value={value.subcategoryId}
        onChange={(subcategoryId) => {
          const category = getCategoryBySubcategoryId(subcategoryId)
          if (!category) return

          onChange({ ...value, categoryId: category.id, subcategoryId })
          clearError('subcategoryId')
          clearError('categoryId')
        }}
        error={errors.subcategoryId}
      />

      <Textarea
        label="Описание"
        placeholder="Коротко опишите, чему можете научить"
        value={value.description}
        onChange={(description) => {
          onChange({ ...value, description })
          clearError('description')
        }}
        error={errors.description}
      />

      <ImagePicker files={value.images} onChange={(images) => onChange({ ...value, images })} />

      <div className={styles.actions}>
        <Button variant="outline" size="form" type="button" onClick={onBack}>
          Назад
        </Button>
        <Button type="submit" size="form">
          Продолжить
        </Button>
      </div>
    </form>
  )
}
