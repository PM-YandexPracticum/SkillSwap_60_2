import { forwardRef, type ReactNode } from 'react'
import { Field, useField, type FieldProps } from '../Field/Field'
import styles from '../Field/Field.module.css'

export interface InputProps extends FieldProps {
  type?: 'text' | 'email' | 'password'
  name?: string
  autoComplete?: string
  endAdornment?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(props, ref) {
  const { field, control } = useField(props)
  const { value, onChange, type = 'text', name, autoComplete, endAdornment } = props

  return (
    <Field {...field}>
      <input
        {...control}
        ref={ref}
        type={type}
        name={name}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {endAdornment && <span className={styles.icon}>{endAdornment}</span>}
    </Field>
  )
})
