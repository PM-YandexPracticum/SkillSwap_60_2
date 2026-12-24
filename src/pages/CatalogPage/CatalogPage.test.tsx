import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import CatalogPage from './index';
import usersReducer from '../../store/slices/usersSlice/usersSlice.ts';
import skillsReducer from '../../store/slices/skillsSlice/skillsSlice.ts';
import favoritesReducer from '../../store/slices/favoritesSlice/favoritesSlice.ts';
import {authReducer} from '../../store/slices/authSlice/authSlice.ts';

beforeAll(() => {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.IntersectionObserver =
    MockIntersectionObserver as unknown as typeof IntersectionObserver;
});

function renderPage(preloadedState?: any) {
  const store = configureStore({
    reducer: {
      users: usersReducer,
      skills: skillsReducer,
      favorites: favoritesReducer,
      auth: authReducer,
    },
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>
    </Provider>,
  );
}

const mockUsers = [
  {
    id: 'u1',
    name: 'Иван',
    cityId: 'moscow',
    gender: 'male',
    birthDate: '1990-05-15',
    avatarUrl: null,
    aboutMe: '...',
    learningSubcategoryIds: ['music-and-sound'],
    createdAt: '2025-01-10T09:00:00.000Z',
  },
  {
    id: 'u2',
    name: 'Анна',
    cityId: 'kazan',
    gender: 'female',
    birthDate: '1999-08-20',
    avatarUrl: null,
    aboutMe: '...',
    learningSubcategoryIds: ['photography'],
    createdAt: '2024-03-22T12:15:00.000Z',
  },
];

const mockSkills = [
  {
    id: 's1',
    authorId: 'u1',
    title: 'Барабаны',
    subcategoryId: 'music-and-sound',
    description: '...',
    imageUrls: [],
    createdAt: '2026-01-15T10:30:00.000Z',
  },
  {
    id: 's2',
    authorId: 'u2',
    title: 'Фотография',
    subcategoryId: 'photography',
    description: '...',
    imageUrls: [],
    createdAt: '2026-02-04T14:15:00.000Z',
  },
];

const baseState = {
  users: { items: mockUsers, status: 'succeeded' as const, error: null },
  skills: { items: mockSkills, loading: false, error: null },
  favorites: { byUser: {}, status: 'succeeded' as const, error: null },
};


describe('CatalogPage', () => {
 it('сочетание фильтров: teach + Москва', async () => {
  renderPage(baseState);
  await userEvent.click(screen.getByRole('radio', { name: /могу научить/i }));
  await userEvent.click(screen.getByRole('checkbox', { name: /москва/i }));

  expect(await screen.findByText('Иван')).toBeInTheDocument();
  expect(screen.queryByText('Анна')).not.toBeInTheDocument();
  expect(await screen.findByText(/Подходящие предложения/)).toHaveTextContent('1');
});

it('удаление чипа', async () => {
  renderPage(baseState);
  await userEvent.click(screen.getByRole('radio', { name: /могу научить/i }));
  expect(screen.getByLabelText(/Удалить фильтр: Могу научить/i)).toBeInTheDocument();
  await userEvent.click(screen.getByLabelText(/Удалить фильтр: Могу научить/i));
  expect(screen.queryByLabelText(/Удалить фильтр: Могу научить/i)).not.toBeInTheDocument();
  expect(await screen.findByText('Популярное')).toBeInTheDocument();
});

it('сброс фильтров возвращает три секции', async () => {
  renderPage(baseState);
  await userEvent.click(screen.getByRole('radio', { name: /могу научить/i }));
  expect(screen.queryByText('Популярное')).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: /сбросить/i }));
  expect(await screen.findByText('Популярное')).toBeInTheDocument();
  expect(await screen.findByText('Новое')).toBeInTheDocument();
  expect(await screen.findByText('Рекомендуем')).toBeInTheDocument();
});

it('счётчик результатов', async () => {
  renderPage(baseState);
  await userEvent.click(screen.getByRole('radio', { name: /могу научить/i }));
  await userEvent.click(screen.getByRole('checkbox', { name: /москва/i }));
  expect(await screen.findByText(/Подходящие предложения/)).toHaveTextContent('1');
});
});