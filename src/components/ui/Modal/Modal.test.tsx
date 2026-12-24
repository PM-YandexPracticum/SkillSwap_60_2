import { useState } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Modal } from './Modal'

function ModalHarness() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>
        Открыть
      </button>
      {isOpen && (
        <Modal
          title="Тестовая модалка"
          showCloseButton
          onClose={() => setIsOpen(false)}
        >
          <button type="button">Действие</button>
        </Modal>
      )}
    </>
  )
}

describe('Modal', () => {
  it('keeps keyboard focus inside and restores it to the opener', async () => {
    render(<ModalHarness />)

    const opener = screen.getByRole('button', { name: 'Открыть' })
    opener.focus()
    fireEvent.click(opener)

    const closeButton = await screen.findByRole('button', { name: 'Закрыть' })
    expect(document.activeElement).toBe(closeButton)

    closeButton.focus()
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toHaveAccessibleName('Действие')

    fireEvent.keyDown(document, { key: 'Tab' })
    expect(document.activeElement).toHaveAccessibleName('Закрыть')

    fireEvent.keyDown(document, { key: 'Escape' })

    await waitFor(() => expect(opener).toHaveFocus())
  })

  it('closes on an overlay click', async () => {
    render(<ModalHarness />)

    fireEvent.click(screen.getByRole('button', { name: 'Открыть' }))
    const closeButton = await screen.findByRole('button', { name: 'Закрыть' })
    const overlay = closeButton.closest('[class*="overlay"]')

    expect(overlay).not.toBeNull()
    fireEvent.click(overlay!)
    await waitFor(() => expect(closeButton).not.toBeInTheDocument())
  })
})
