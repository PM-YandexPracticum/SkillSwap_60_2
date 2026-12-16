import { useId, type HTMLAttributes, type ReactNode } from 'react'
import styles from './Field.module.css'

export interface FieldOptions {
  id?: string
  label?: string
  hint?: string
  error?: string
  className?: string
  placeholder?: string
  disabled?: boolean
}

export interface FieldProps<T = string> extends FieldOptions {
  value: T
  onChange: (value: T) => void
}

export function useField(props: FieldOptions) {
  const generatedId = useId()
  const { id = generatedId, label, hint, error, className, disabled, placeholder } = props

  return {
    field: { id, label, className, hint, error },
    control: {
      id,
      disabled,
      placeholder,
      className: styles.control,
      'aria-invalid': !!error,
      'aria-describedby': error || hint ? id + '-message' : undefined,
    },
  }
}

interface FieldLayout extends FieldOptions {
  container?: HTMLAttributes<HTMLDivElement>
  children: ReactNode
}

export function Field(props: FieldLayout) {
  const { id, label, hint, error, className, container, children } = props
  const message = error || hint
  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      {label && <label htmlFor={id}>{label}</label>}
      <div
        {...container}
        className={[styles.container, container?.className].filter(Boolean).join(' ')}
      >
        {children}
      </div>
      {message && (
        <p id={id + '-message'} role={error ? 'alert' : undefined}>
          {message}
        </p>
      )}
    </div>
  )
}
