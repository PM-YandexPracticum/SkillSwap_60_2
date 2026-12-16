import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { useField, type FieldOptions } from './Field'

export function useDropdown(props: FieldOptions, className?: string) {
  const { field, control } = useField(props)
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (props.disabled) setOpen(false)
  }, [props.disabled])

  function close() {
    inputRef.current?.focus()
    setOpen(false)
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (open && event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      close()
    }
  }

  return {
    field: { ...field, container: { className, onBlur, onKeyDown } },
    control: { ...control, ref: inputRef, 'aria-expanded': open },
    open,
    setOpen,
    close,
  }
}
