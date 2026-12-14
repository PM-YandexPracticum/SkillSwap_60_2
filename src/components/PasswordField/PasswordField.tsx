import { forwardRef, useEffect, useState } from 'react'
import eye from '@/shared/assets/icons/eye.svg'
import { Input, type InputProps } from '../ui/Input'
import { IconButton } from '../ui/iconbutton'
import styles from './PasswordField.module.css'

export type PasswordFieldProps = Omit<InputProps, 'type' | 'endAdornment'>

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordField(props, ref) {
    const [showPassword, setShowPassword] = useState(false)
    const visible = showPassword && !props.disabled
    const action = visible ? 'Скрыть пароль' : 'Показать пароль'

    useEffect(() => {
      if (props.disabled) setShowPassword(false)
    }, [props.disabled])

    return (
      <Input
        {...props}
        ref={ref}
        className={[styles.field, props.className].filter(Boolean).join(' ')}
        type={visible ? 'text' : 'password'}
        endAdornment={
          <IconButton
            className={styles.toggle}
            icon={<img src={eye} alt="" />}
            ariaLabel={action}
            title={action}
            disabled={props.disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setShowPassword((current) => !current)}
          />
        }
      />
    )
  },
)
