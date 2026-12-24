import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import authReducer, { setSession } from '@/store/slices/authSlice/authSlice'
import { favoritesReducer } from '@/store/slices/favoritesSlice/favoritesSlice'
import usersReducer from '@/store/slices/usersSlice/usersSlice'
import { useFavorite } from './useFavorite'

function makeStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      favorites: favoritesReducer,
      users: usersReducer,
    },
  })
}

function Harness() {
  const { isLiked, handleToggle } = useFavorite('u2')
  return (
    <button type="button" onClick={handleToggle}>
      {isLiked ? 'liked' : 'not liked'}
    </button>
  )
}

function CurrentPath() {
  const location = useLocation()
  return <span data-testid="current-path">{location.pathname}</span>
}

function RedirectState() {
  const location = useLocation()
  return <span data-testid="redirect-state">{JSON.stringify(location.state)}</span>
}

describe('useFavorite', () => {
  it('redirects guests to login and preserves the previous location', () => {
    render(
      <Provider store={makeStore()}>
        <MemoryRouter initialEntries={[{ pathname: '/skill/u1', state: undefined }]}>
          <Routes>
            <Route path="/skill/:id" element={<Harness />} />
            <Route
              path="/register"
              element={
                <>
                  <CurrentPath />
                  <RedirectState />
                </>
              }
            />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'not liked' }))

    expect(screen.getByTestId('current-path')).toHaveTextContent('/register')
    expect(screen.getByTestId('redirect-state')).toHaveTextContent('/skill/u1')
  })

  it('toggles favorites for authenticated users', () => {
    const store = makeStore()
    store.dispatch(setSession({ id: 'u1', name: 'User', email: 'u@example.com', token: 't' }))

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Harness />
        </MemoryRouter>
      </Provider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'not liked' }))

    expect(store.getState().favorites.byUser.u1).toContain('u2')
  })
})
