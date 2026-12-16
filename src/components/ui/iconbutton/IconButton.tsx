import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './IconButton.module.css'

export type IconButtonSize = 'small' | 'medium' | 'large'
export type IconButtonVariant = 'ghost' | 'soft' | 'outline'

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label' | 'aria-pressed'
> {
  icon: ReactNode
  ariaLabel: string
  active?: boolean
  badge?: boolean
  size?: IconButtonSize
  variant?: IconButtonVariant
}

export function IconButton({
  icon,
  ariaLabel,
  active,
  badge = false,
  size = 'medium',
  variant = 'ghost',
  className,
  type = 'button',
  ...buttonProps
}: IconButtonProps) {
  const buttonClassName = [
    styles.button,
    styles[size],
    styles[variant],
    active && styles.isActive,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      {...buttonProps}
      className={buttonClassName}
      type={type}
      aria-label={ariaLabel}
      aria-pressed={active}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      {badge && <span className={styles.badge} data-notification-badge="" aria-hidden="true" />}
    </button>
  )
}

export default IconButton
