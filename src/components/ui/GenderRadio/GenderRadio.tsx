import { RadioGroup } from '../RadioGroup/RadioGroup'
import type { RadioOption } from '../RadioGroup/RadioGroup'

export type GenderRadioValue = 'all' | 'male' | 'female'

export interface GenderRadioProps {
  /** Текущее значение. Если не передано, компонент использует default: 'all'. */
  value?: GenderRadioValue
  /** Вызывается при выборе другого значения. */
  onChange: (value: GenderRadioValue) => void
  /** Необязательное имя HTML-группы радиокнопок. */
  name?: string
}

const OPTIONS: readonly RadioOption<GenderRadioValue>[] = [
  { value: 'all', label: 'Не имеет значения' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
]

export function GenderRadio({ value, onChange, name }: GenderRadioProps) {
  return (
    <RadioGroup
      name={name}
      legend="Пол автора"
      legendMode="visible"
      options={OPTIONS}
      value={value}
      defaultValue="all"
      onChange={onChange}
    />
  )
}
