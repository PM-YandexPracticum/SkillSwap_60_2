import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm'

const credentials = { email: 'test@example.com', password: 'test-password' }

async function fillCredentials(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Email'), credentials.email)
  await user.type(screen.getByLabelText('Пароль'), credentials.password)
}

describe('LoginForm', () => {
  it('renders the existing credentials fields and submit button', () => {
    render(<LoginForm onSubmit={vi.fn()} />)

    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Пароль')).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: 'Войти' })).toHaveAttribute('type', 'submit')
    expect(screen.getByRole('button', { name: /Продолжить с Google/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Продолжить с Apple/ })).toBeInTheDocument()
  })

  it('submits the current credentials by clicking the button', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await fillCredentials(user)
    await user.click(screen.getByRole('button', { name: 'Войти' }))

    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith(credentials)
  })

  it('prevents the default form submission', () => {
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    expect(fireEvent.submit(screen.getByRole('form', { name: 'Вход' }))).toBe(false)
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  it('supports submission by Enter', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await fillCredentials(user)
    await user.keyboard('{Enter}')

    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith(credentials)
  })

  it('does not submit when clicking social buttons or toggling password visibility', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /Продолжить с Google/ }))
    await user.click(screen.getByRole('button', { name: /Продолжить с Apple/ }))
    await user.click(screen.getByRole('button', { name: 'Показать пароль' }))

    expect(screen.getByLabelText('Пароль')).toHaveAttribute('type', 'text')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('displays external field errors and the general authentication error', () => {
    const error = 'Email или пароль введён неверно'
    render(<LoginForm onSubmit={vi.fn()} emailError="Проверьте email" error={error} />)

    expect(screen.getByText('Проверьте email')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText(error)).toHaveAttribute('role', 'alert')
  })

  it('блокирует повторную отправку и поля на время асинхронного onSubmit', async () => {
    const user = userEvent.setup()
    let resolveSubmit!: () => void
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve
        }),
    )

    render(<LoginForm onSubmit={onSubmit} />)

    await fillCredentials(user)
    await user.click(screen.getByRole('button', { name: 'Войти' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: /Вход/i })).toBeDisabled()

    // повторный клик/Enter во время запроса не вызывает onSubmit снова
    await user.click(screen.getByRole('button', { name: /Вход/i }))
    await user.keyboard('{Enter}')
    expect(onSubmit).toHaveBeenCalledTimes(1)

    // поля disabled — изменить нельзя
    expect(screen.getByLabelText('Email')).toBeDisabled()
    expect(screen.getByLabelText('Пароль')).toBeDisabled()

    resolveSubmit()

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Войти' })).toBeEnabled()
    })
  })

  it('разблокирует кнопку после ошибки onSubmit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockRejectedValue(new Error('Не удалось войти'))

    render(<LoginForm onSubmit={onSubmit} />)

    await fillCredentials(user)
    await user.click(screen.getByRole('button', { name: 'Войти' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Войти' })).toBeEnabled()
    })
  })
})
