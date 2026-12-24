import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'outline'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'form'
}

export function Button({
  children,
  className,
  disabled,
  type = 'button',
  variant = 'primary',
  size,
  ...buttonProps
}: ButtonProps) {
  const variantClassName = variant === 'outline' ? styles.outline : styles.primary
  const buttonClassName = [
    styles.button,
    size === 'form' && styles.formSize,
    variantClassName,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button {...buttonProps} className={buttonClassName} disabled={disabled} type={type}>
      {children}
    </button>
  )
}

export default Button
