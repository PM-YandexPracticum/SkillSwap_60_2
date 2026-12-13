import { useEffect, useState, type KeyboardEvent } from 'react'
import checkboxDone from '@/shared/assets/icons/checkbox-done.svg'
import checkboxEmpty from '@/shared/assets/icons/checkbox-empty.svg'
import chevronDown from '@/shared/assets/icons/chevron-down.svg'
import chevronUp from '@/shared/assets/icons/chevron-up.svg'
import cross from '@/shared/assets/icons/cross.svg'
import { Field, type FieldProps } from '../Field/Field'
import { useDropdown } from '../Field/useDropdown'
import { IconButton } from '../iconbutton'
import fieldStyles from '../Field/Field.module.css'
import styles from './Select.module.css'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export type SelectProps = {
  options: readonly SelectOption[]
  searchable?: boolean
} & ((FieldProps & { multiple?: false }) | (FieldProps<string[]> & { multiple: true }))

export function Select(props: SelectProps) {
  const { options, searchable, multiple, placeholder = 'Не указан' } = props
  const { field, control, open, setOpen, close } = useDropdown(props, styles.select)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(-1)
  const listId = control.id + '-options'
  const selected = multiple ? props.value : [props.value]
  const display = selected
    .map((value) => value && options.find((option) => option.value === value)?.label)
    .filter(Boolean)
    .join(', ')
  const searching = open && searchable
  const search = searching ? query.trim().toLowerCase() : ''
  const visible = search
    ? options.filter((option) => option.label.toLowerCase().includes(search))
    : options
  const enabled = visible.filter((option) => !option.disabled)
  const current = enabled[active]
  const activeId = open && current ? listId + '-' + visible.indexOf(current) : undefined

  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: 'nearest' })
  }, [activeId])

  function show(search = '', index = -1) {
    setOpen(true)
    setQuery(search)
    setActive(index)
  }

  function choose(value: string) {
    if (props.multiple) {
      props.onChange(
        selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value],
      )
    } else {
      props.onChange(value)
      close()
    }
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    const { key } = event
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault()
      const step = key === 'ArrowDown' ? 1 : -1
      const first = step === 1 ? 0 : enabled.length - 1
      if (!open) show('', first)
      else if (!current) setActive(first)
      else setActive((active + step + enabled.length) % enabled.length)
    } else if (key === 'Enter' || (!searchable && key === ' ')) {
      event.preventDefault()
      if (!open) show('', 0)
      else if (enabled.length) choose((current ?? enabled[0]).value)
    } else if (open && !searchable && (key === 'Home' || key === 'End')) {
      event.preventDefault()
      setActive(key === 'Home' ? 0 : enabled.length - 1)
    }
  }

  return (
    <Field {...field}>
      <input
        {...control}
        role="combobox"
        aria-controls={open ? listId : undefined}
        aria-activedescendant={activeId}
        autoComplete="off"
        readOnly={!searchable}
        placeholder={searching && display ? display : placeholder}
        value={searching ? query : display}
        onFocus={searchable && !open ? () => show() : undefined}
        onChange={(event) => show(event.target.value)}
        onKeyDown={handleKey}
        onClick={() => {
          if (!open) show()
          else if (!searchable) close()
        }}
      />
      {searching && query ? (
        <IconButton
          className={fieldStyles.icon}
          icon={<img src={cross} alt="" />}
          ariaLabel="Очистить поиск"
          onClick={() => {
            show()
            control.ref.current?.focus()
          }}
        />
      ) : (
        <img className={fieldStyles.icon} src={open ? chevronUp : chevronDown} alt="" />
      )}
      {open && (
        <div className={styles.dropdown} onMouseDown={(event) => event.preventDefault()}>
          <ul
            id={listId}
            role="listbox"
            aria-label={props.label ?? placeholder}
            aria-multiselectable={multiple}
            className={styles.options}
          >
            {visible.map((option, index) => {
              const checked = selected.includes(option.value)
              return (
                <li
                  key={option.value}
                  id={listId + '-' + index}
                  role="option"
                  aria-selected={checked}
                  aria-disabled={option.disabled}
                  className={option === current ? styles.active : undefined}
                  onClick={() => !option.disabled && choose(option.value)}
                >
                  {multiple && <img src={checked ? checkboxDone : checkboxEmpty} alt="" />}
                  {option.label}
                </li>
              )
            })}
            {!visible.length && <li role="presentation">Ничего не найдено</li>}
          </ul>
        </div>
      )}
    </Field>
  )
}
