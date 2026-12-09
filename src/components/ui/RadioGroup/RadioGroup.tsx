import { useId, useState } from 'react'
import styles from './RadioGroup.module.css'

export interface RadioOption<T extends string> {
  readonly value: T
  readonly label: string
}

interface RadioGroupProps<T extends string> {
  name?: string
  legend: string
  legendMode: 'visible' | 'spacer'
  options: readonly RadioOption<T>[]
  value?: T
  defaultValue: T
  onChange: (value: T) => void
}

export function RadioGroup<T extends string>({
  name,
  legend,
  legendMode,
  options,
  value,
  defaultValue,
  onChange,
}: RadioGroupProps<T>) {
  const generatedId = useId()
  const [internalValue, setInternalValue] = useState<T>(defaultValue)

  const isControlled = value !== undefined
  const selectedValue = isControlled ? value : internalValue
  const groupName = name ?? `radio-group-${generatedId}`

  const handleChange = (nextValue: T) => {
    if (!isControlled) {
      setInternalValue(nextValue)
    }

    onChange(nextValue)
  }

  return (
    <fieldset className={styles.group}>
      <legend
        className={
          legendMode === 'visible' ? styles.legend : styles.legendSpacer
        }
      >
        {legend}
      </legend>

      <div className={styles.options}>
        {options.map((option) => (
          <label className={styles.option} key={option.value}>
            <input
              className={styles.input}
              type="radio"
              name={groupName}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={() => handleChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
