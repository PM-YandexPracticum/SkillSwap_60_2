import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ActiveFiltersList } from './ActiveFiltersList'

const filters = [
  { id: 'type:learn', label: 'Хочу научиться' },
  { id: 'skill:english', label: 'Английский' },
]

describe('ActiveFiltersList', () => {
  it('отображает список и передаёт идентификатор нужного фильтра', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<ActiveFiltersList filters={filters} onDelete={onDelete} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: 'Удалить фильтр: Английский' }))
    expect(onDelete).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledWith('skill:english')
  })

  it('не рендерит контейнер при пустом массиве', () => {
    const { container } = render(<ActiveFiltersList filters={[]} onDelete={vi.fn()} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('удаляет чипсы при обновлении состояния родителя и скрывает пустой список', async () => {
    function Example() {
      const [active, setActive] = useState(filters)
      return (
        <ActiveFiltersList
          filters={active}
          onDelete={(id) => setActive((previous) => previous.filter((item) => item.id !== id))}
        />
      )
    }

    const user = userEvent.setup()
    const { container } = render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Удалить фильтр: Английский' }))
    expect(screen.queryByText('Английский')).not.toBeInTheDocument()
    expect(screen.getByText('Хочу научиться')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Удалить фильтр: Хочу научиться' }))
    expect(container).toBeEmptyDOMElement()
  })
})
