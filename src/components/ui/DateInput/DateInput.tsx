import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import calendar from '@/shared/assets/icons/calendar.svg'
import { Button } from '../Button'
import { IconButton } from '../iconbutton'
import { Field, type FieldProps } from '../Field/Field'
import { useDropdown } from '../Field/useDropdown'
import fieldStyles from '../Field/Field.module.css'
import styles from './DateInput.module.css'

export type DateInputProps = FieldProps

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
const dayLabel = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' })
const months = Array.from({ length: 12 }, (_, month) => {
  const name = new Date(2000, month).toLocaleString('ru-RU', { month: 'long' })
  return name[0].toUpperCase() + name.slice(1)
})

function makeDate(year: number, month: number, day: number) {
  const date = new Date(0)
  date.setFullYear(year, month, day)
  date.setHours(12, 0, 0, 0)
  return date
}

function isoDate(date: Date) {
  return [
    date.getFullYear().toString().padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

interface CalendarProps extends Pick<DateInputProps, 'value' | 'onChange'> {
  onClose: () => void
}

function Calendar({ value, onChange, onClose }: CalendarProps) {
  const [draft, setDraft] = useState(value)
  const [cursor, setCursor] = useState(() => (value ? new Date(value + 'T12:00:00') : new Date()))
  const dayRef = useRef<HTMLButtonElement>(null)
  const cursorDate = isoDate(cursor)
  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const offset = (makeDate(year, month, 1).getDay() + 6) % 7
  const days = Array.from({ length: 42 }, (_, i) => makeDate(year, month, i + 1 - offset))
  const firstYear = Math.max(1, year - 100)
  const years = Array.from(
    { length: Math.min(9999, year + 100) - firstYear + 1 },
    (_, i) => firstYear + i,
  )

  useEffect(() => {
    if (!(document.activeElement instanceof HTMLSelectElement)) dayRef.current?.focus()
  }, [cursor])

  function changeMonth(y: number, m: number) {
    const lastDay = makeDate(y, m + 1, 0).getDate()
    setCursor(makeDate(y, m, Math.min(cursor.getDate(), lastDay)))
  }

  function move(event: KeyboardEvent<HTMLButtonElement>) {
    const steps: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    }
    const step = steps[event.key]
    if (!step) return
    event.preventDefault()
    const next = makeDate(year, month, cursor.getDate() + step)
    if (next.getFullYear() >= 1 && next.getFullYear() <= 9999) setCursor(next)
  }

  return (
    <div className={styles.calendar} role="dialog" aria-label="Выбор даты" tabIndex={-1}>
      <div className={styles.header}>
        <select
          aria-label="Месяц"
          value={month}
          onChange={(e) => changeMonth(year, Number(e.target.value))}
        >
          {months.map((name, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
        <select
          aria-label="Год"
          value={year}
          onChange={(e) => changeMonth(Number(e.target.value), month)}
        >
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </div>
      <div className={styles.grid}>
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
        {days.map((day) => {
          const date = isoDate(day)
          const current = date === cursorDate
          return (
            <button
              key={date}
              type="button"
              ref={current ? dayRef : undefined}
              tabIndex={current ? 0 : -1}
              aria-label={dayLabel.format(day)}
              aria-pressed={date === draft}
              disabled={day.getFullYear() < 1 || day.getFullYear() > 9999}
              className={day.getMonth() !== month ? styles.adjacent : undefined}
              onKeyDown={move}
              onClick={() => {
                setDraft(date)
                setCursor(day)
              }}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>
      <div className={styles.actions}>
        <Button variant="outline" onClick={onClose}>
          Отменить
        </Button>
        <Button
          disabled={!draft}
          onClick={() => {
            onChange(draft)
            onClose()
          }}
        >
          Выбрать
        </Button>
      </div>
    </div>
  )
}

export function DateInput(props: DateInputProps) {
  const { field, control, open, setOpen, close } = useDropdown(props)
  const date = new Date(props.value + 'T12:00:00')
  const value = !Number.isNaN(date.getTime()) && isoDate(date) === props.value ? props.value : ''

  return (
    <Field {...field}>
      <input
        {...control}
        readOnly
        value={value.split('-').reverse().join('.')}
        placeholder={props.placeholder ?? 'дд.мм.гггг'}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
            event.preventDefault()
            setOpen(true)
          }
        }}
      />
      <IconButton
        className={fieldStyles.icon}
        ariaLabel={open ? 'Закрыть календарь' : 'Открыть календарь'}
        icon={<img src={calendar} alt="" />}
        disabled={props.disabled}
        onClick={() => setOpen(!open)}
      />
      {open && <Calendar key={value} value={value} onChange={props.onChange} onClose={close} />}
    </Field>
  )
}
