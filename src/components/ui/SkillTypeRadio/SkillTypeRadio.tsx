import type { SkillType } from '@/shared/types'
import { RadioGroup } from '../RadioGroup/RadioGroup'
import type { RadioOption } from '../RadioGroup/RadioGroup'

export type SkillTypeRadioValue = 'all' | SkillType

export interface SkillTypeRadioProps {
  /** Текущее значение. Если не передано, компонент использует default: 'all'. */
  value?: SkillTypeRadioValue
  /** Вызывается при выборе другого значения. */
  onChange: (value: SkillTypeRadioValue) => void
  /** Необязательное имя HTML-группы радиокнопок. */
  name?: string
}

const OPTIONS: readonly RadioOption<SkillTypeRadioValue>[] = [
  { value: 'all', label: 'Всё' },
  { value: 'learn', label: 'Хочу научиться' },
  { value: 'teach', label: 'Могу научить' },
]

export function SkillTypeRadio({
  value,
  onChange,
  name,
}: SkillTypeRadioProps) {
  return (
    <RadioGroup
      name={name}
      legend="Тип навыка"
      legendMode="spacer"
      options={OPTIONS}
      value={value}
      defaultValue="all"
      onChange={onChange}
    />
  )
}
