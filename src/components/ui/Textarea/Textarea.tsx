import { forwardRef } from 'react'
import { Field, useField, type FieldProps } from '../Field/Field'

export interface TextareaProps extends FieldProps {
  name?: string
  rows?: number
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
      </Field>
    )
  },
)
