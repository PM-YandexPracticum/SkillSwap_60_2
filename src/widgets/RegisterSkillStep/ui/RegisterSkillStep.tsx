import { Button } from '@/components/ui/Button'
import { ImagePicker } from '@/components/ui/ImagePicker'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { getSubcategoriesByCategoryId, getCategoryBySubcategoryId } from '@/entities/categories/lib/categoryUtils'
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

export function RegisterSkillStep({ value, onChange, onBack, onComplete }: RegisterSkillStepProps) {
  const subcategories = getSubcategoriesByCategoryId(value.categoryId || null)
  const subcategoryOptions = subcategories.map(({ id, name }) => ({ value: id, label: name }))

  return (
    <form
      aria-label="Навык, которым вы хотите поделиться"
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault()
        onComplete()
      }}
    >
      <Input
        label="Название навыка"
        placeholder="Введите название вашего навыка"
        value={value.title}
        onChange={(title) => onChange({ ...value, title })}
      />

      <Select
        label="Категория навыка"
        placeholder="Выберите категорию навыка"
        options={categoryOptions}
        value={value.categoryId}
        onChange={(categoryId) => {
          if (categoryId !== value.categoryId) {
            onChange({ ...value, categoryId, subcategoryId: '' })
          }
        }}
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
        }}
      />

      <Textarea
        label="Описание"
        placeholder="Коротко опишите, чему можете научить"
        value={value.description}
        onChange={(description) => onChange({ ...value, description })}
      />

      <ImagePicker files={value.images} onChange={(images) => onChange({ ...value, images })} />

      <div className={styles.actions}>
        <Button variant="outline" size="form" onClick={onBack}>
          Назад
        </Button>
        <Button type="submit" size="form">
          Продолжить
        </Button>
      </div>
    </form>
  )
}
