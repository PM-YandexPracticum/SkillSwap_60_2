import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { RegistrationFlow } from './RegistrationFlow'
import * as authApi from '@/api/auth'
import authReducer from '@/store/slices/authSlice/authSlice'
import usersReducer from '@/store/slices/usersSlice/usersSlice'
import { skillsReducer } from '@/store/slices/skillsSlice'

vi.mock('@/api/auth', () => ({
  isEmailTaken: vi.fn(),
  registerUserApi: vi.fn(),
}))

vi.mock('@/components/ui/DateInput', () => ({
  DateInput: ({
    label,
    value,
    onChange,
    placeholder,
  }: {
    label: string
    value: string
    onChange: (v: string) => void
    placeholder?: string
  }) => (
    <label>
      {label}
      <input
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  ),
}))

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

function makeStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      users: usersReducer,
      skills: skillsReducer,
    },
  })
}

function renderFlow(initialEntries?: Parameters<typeof MemoryRouter>[0]['initialEntries']) {
  const store = makeStore()
  const onComplete = vi.fn()

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>
        <RegistrationFlow onComplete={onComplete} />
      </MemoryRouter>
    </Provider>,
  )

  return { store, onComplete }
}

const getEmailInput = () => screen.getByLabelText(/^email$/i)
const getPasswordInput = () =>
  screen.getByPlaceholderText(/придумайте надёжный пароль/i)

async function fillStep1() {
  vi.mocked(authApi.isEmailTaken).mockResolvedValue(false)
  fireEvent.change(getEmailInput(), { target: { value: 'new@example.com' } })
  fireEvent.change(getPasswordInput(), { target: { value: '12345678' } })
  fireEvent.click(screen.getByRole('button', { name: /далее/i }))
  await screen.findByText(/расскажите немного о себе/i)
}

async function fillStep2() {
  fireEvent.change(screen.getByLabelText(/^имя$/i), { target: { value: 'Иван' } })
  fireEvent.change(screen.getByLabelText(/дата рождения/i), {
    target: { value: '01.01.1990' },
  })

  fireEvent.click(screen.getByRole('combobox', { name: 'Пол' }))
  fireEvent.click(screen.getByRole('option', { name: 'Мужской' }))

  fireEvent.click(screen.getByRole('combobox', { name: 'Город' }))
  fireEvent.click(screen.getByRole('option', { name: 'Москва' }))

  fireEvent.click(screen.getByPlaceholderText('Выберите категорию'))
  fireEvent.click(screen.getByRole('option', { name: 'Творчество и искусство' }))

  fireEvent.click(screen.getByPlaceholderText('Выберите подкатегорию'))
  fireEvent.click(screen.getByRole('option', { name: 'Фотография' }))

  fireEvent.click(screen.getByRole('button', { name: /продолжить/i }))
  await screen.findByText(/укажите, чем вы готовы поделиться/i)
}

async function fillStep3() {
  fireEvent.change(screen.getByLabelText(/название навыка/i), {
    target: { value: 'Игра на гитаре' },
  })

  fireEvent.click(screen.getByRole('combobox', { name: 'Категория навыка' }))
  fireEvent.click(screen.getByRole('option', { name: 'Творчество и искусство' }))

  fireEvent.click(screen.getByRole('combobox', { name: 'Подкатегория навыка' }))
  fireEvent.click(screen.getByRole('option', { name: 'Фотография' }))

  fireEvent.change(screen.getByPlaceholderText(/коротко опишите/i), {
    target: { value: 'Научу основам игры на гитаре' },
  })

  fireEvent.click(screen.getByRole('button', { name: /продолжить/i }))
  await screen.findByRole('heading', { name: 'Ваше предложение' })
}

describe('RegistrationFlow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('показывает «Email уже используется» и остаётся на первом шаге', async () => {
    vi.mocked(authApi.isEmailTaken).mockResolvedValue(true)

    renderFlow()

    fireEvent.change(getEmailInput(), { target: { value: 'ivan@example.com' } })
    fireEvent.change(getPasswordInput(), { target: { value: '12345678' } })
    fireEvent.click(screen.getByRole('button', { name: /далее/i }))

    expect(await screen.findByText(/email уже используется/i)).toBeInTheDocument()
    expect(getEmailInput()).toHaveValue('ivan@example.com')
    expect(getPasswordInput()).toHaveValue('12345678')
    expect(screen.getByText(/добро пожаловать в skillswap/i)).toBeInTheDocument()
  })

  it('блокирует кнопку и поля на время проверки email', async () => {
    let resolveTaken!: (value: boolean) => void
    vi.mocked(authApi.isEmailTaken).mockReturnValue(
      new Promise<boolean>((resolve) => {
        resolveTaken = resolve
      }),
    )

    renderFlow()

    fireEvent.change(getEmailInput(), { target: { value: 'new@example.com' } })
    fireEvent.change(getPasswordInput(), { target: { value: '12345678' } })
    fireEvent.click(screen.getByRole('button', { name: /далее/i }))

    // Пока промис не завершён — кнопка в состоянии загрузки и disabled, поля disabled
    expect(screen.getByRole('button', { name: /проверка/i })).toBeDisabled()
    expect(getEmailInput()).toBeDisabled()
    expect(getPasswordInput()).toBeDisabled()

    // Попытка изменить пароль во время запроса не меняет значение
    fireEvent.change(getPasswordInput(), { target: { value: '1' } })
    expect(getPasswordInput()).toHaveValue('12345678')

    resolveTaken(false)

    await waitFor(() => {
      expect(screen.getByText(/расскажите немного о себе/i)).toBeInTheDocument()
    })
  })

  it('показывает ошибку, если проверка email завершилась ошибкой, и позволяет повторить попытку', async () => {
    vi.mocked(authApi.isEmailTaken)
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(false)

    renderFlow()

    fireEvent.change(getEmailInput(), { target: { value: 'new@example.com' } })
    fireEvent.change(getPasswordInput(), { target: { value: '12345678' } })
    fireEvent.click(screen.getByRole('button', { name: /далее/i }))

    expect(
      await screen.findByText(/не удалось проверить email/i),
    ).toBeInTheDocument()
    expect(getEmailInput()).toHaveValue('new@example.com')
    expect(getPasswordInput()).toHaveValue('12345678')
    expect(screen.getByText(/добро пожаловать в skillswap/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /далее/i }))

    await waitFor(() => {
      expect(screen.getByText(/расскажите немного о себе/i)).toBeInTheDocument()
    })
  })

  it('показывает ошибку при коротком пароле и не переходит на шаг 2', async () => {
    renderFlow()

    fireEvent.change(getEmailInput(), { target: { value: 'new@example.com' } })
    fireEvent.change(getPasswordInput(), { target: { value: '123' } })
    fireEvent.click(screen.getByRole('button', { name: /далее/i }))

    expect(await screen.findByText(/не менее 8/i)).toBeInTheDocument()
    expect(screen.getByText(/добро пожаловать в skillswap/i)).toBeInTheDocument()
    expect(authApi.isEmailTaken).not.toHaveBeenCalled()
  })

  it('переходит на шаг 2 при корректных данных', async () => {
    renderFlow()
    await fillStep1()
    expect(screen.getByText(/расскажите немного о себе/i)).toBeInTheDocument()
  })

  it('при отказе API регистрации показывает ошибку и не теряет данные формы', async () => {
    vi.mocked(authApi.registerUserApi).mockRejectedValue(
      new Error('Не удалось сохранить данные'),
    )

    renderFlow()
    await fillStep1()
    await fillStep2()
    await fillStep3()

    fireEvent.click(screen.getByRole('button', { name: /готово/i }))

    expect(
      await screen.findByText(/не удалось сохранить данные/i),
    ).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Ваше предложение' })).toBeInTheDocument()
    expect(screen.getByText('Игра на гитаре')).toBeInTheDocument()
  })

  it('успешная регистрация вызывает onComplete и переводит в каталог', async () => {
    vi.mocked(authApi.registerUserApi).mockResolvedValue({
      user: {
        id: 'u1',
        name: 'Иван',
        email: 'new@example.com',
        cityId: 'moscow',
        birthDate: '1990-01-01',
        gender: 'male',
        avatarUrl: null,
        aboutMe: '',
        learningSubcategoryIds: ['photography'],
        createdAt: '2026-01-01T00:00:00.000Z',
      },
      skill: {
        id: 's1',
        authorId: 'u1',
        title: 'Игра на гитаре',
        subcategoryId: 'photography',
        description: 'Научу основам игры на гитаре',
        imageUrls: [],
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    })

    const { store, onComplete } = renderFlow()
    await fillStep1()
    await fillStep2()
    await fillStep3()

    fireEvent.click(screen.getByRole('button', { name: /готово/i }))

    await waitFor(() => {
      expect(onComplete).toHaveBeenCalledTimes(1)
      expect(mockNavigate).toHaveBeenCalledWith('/')
    })

    const state = store.getState()
    expect(state.auth.isRegistrationSuccess).toBe(true)
    expect(state.users.items).toHaveLength(1)
    expect(state.skills.items).toHaveLength(1)
  })

  it('при регистрации со страницы навыка возвращает на исходный навык', async () => {
    vi.mocked(authApi.registerUserApi).mockResolvedValue({
      user: {
        id: 'u1',
        name: 'Иван',
        email: 'new@example.com',
        cityId: 'moscow',
        birthDate: '1990-01-01',
        gender: 'male',
        avatarUrl: null,
        aboutMe: '',
        learningSubcategoryIds: ['photography'],
        createdAt: '2026-01-01T00:00:00.000Z',
      },
      skill: {
        id: 's1',
        authorId: 'u1',
        title: 'Игра на гитаре',
        subcategoryId: 'photography',
        description: 'Научу основам игры на гитаре',
        imageUrls: [],
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    })

    renderFlow([
      { pathname: '/register', state: { from: '/skill/original-skill-id' } },
    ])

    await fillStep1()
    await fillStep2()
    await fillStep3()

    fireEvent.click(screen.getByRole('button', { name: /готово/i }))

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/skill/original-skill-id')
    })
  })
})
