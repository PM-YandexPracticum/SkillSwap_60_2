import { useState } from 'react'
import { PasswordField, type PasswordFieldProps } from '../PasswordField'
import styles from './ChangePasswordField.module.css'

export type ChangePasswordFieldProps = Pick<PasswordFieldProps, 'value' | 'onChange'>

function focusInput(input: HTMLInputElement | null) {
  input?.focus()
}

export function ChangePasswordField({ value, onChange }: ChangePasswordFieldProps) {
  const [expanded, setExpanded] = useState(false)

  if (!expanded) {
    return (
      <button type="button" className={styles.action} onClick={() => setExpanded(true)}>
        Изменить пароль
      </button>
    )
  }

  return (
    <PasswordField
      ref={focusInput}
      label="Новый пароль"
      autoComplete="new-password"
      value={value}
      onChange={onChange}
    />
  )
}
