import { forwardRef, type ReactNode } from 'react'
import { Field, useField, type FieldProps } from '../Field/Field'
import styles from '../Field/Field.module.css'

export interface TextareaProps extends FieldProps {
  name?: string
  rows?: number
  endAdornment?: ReactNode
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(props, ref) {
    const { field, control } = useField(props)
    return (
      <Field {...field}>
        <textarea
          {...control}
          ref={ref}
          name={props.name}
          rows={props.rows ?? 3}
          value={props.value}
          onChange={(event) => props.onChange(event.target.value)}
        />
        {props.endAdornment && <span className={styles.icon}>{props.endAdornment}</span>}
      </Field>
    )
  },
)
