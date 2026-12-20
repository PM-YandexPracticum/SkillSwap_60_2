import { BrowserRouter, Navigate, Outlet, Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { ROUTES } from '@/shared/lib/constants'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { restoreSession, selectIsSessionRestored } from '@/store/slices/authSlice/authSlice'
import { AppHeader } from '@/widgets/Header/AppHeader'
import { Footer } from '@/widgets/Footer'
import { PrivateRoute } from '../router/PrivateRoute'

// Lazy-загрузка страниц — каждая страница грузится только при переходе на неё
const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const AllSkillsPage = lazy(() => import('@/pages/AllSkillsPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))
const CreateSkillPage = lazy(() => import('@/pages/CreateSkillPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const ErrorServerPage = lazy(() => import('@/pages/ErrorServerPage'))

function withLayout(page: ReactNode) {
  return (
    <>
      <AppHeader />
      {page}
      <Footer />
    </>
  )
}

function AuthRoutes() {
  const { state } = useLocation()
  const session = useAppSelector((state) => state.auth.session)
  const [initialSession] = useState(session)

  // Восстановленная сессия не должна закрывать форму при прямом переходе.
  if (session && session !== initialSession) {
    return <Navigate to={state?.from ?? ROUTES.HOME} replace />
  }

  return <Outlet />
}

export function AppRouter() {
  const dispatch = useAppDispatch()
  const isRestored = useAppSelector(selectIsSessionRestored)

  useEffect(() => {
    if (!isRestored) dispatch(restoreSession())
  }, [dispatch, isRestored])

  if (!isRestored) return <div>Загрузка...</div>

  return (
    <BrowserRouter>
      <Suspense fallback={<div>Загрузка...</div>}>
        <Routes>
          <Route path={ROUTES.HOME} element={withLayout(<CatalogPage />)} />
          <Route path={ROUTES.SKILL} element={<CreateSkillPage />} />
          <Route path={ROUTES.ALL_SKILLS} element={<AllSkillsPage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />

          <Route element={<AuthRoutes />}>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
          </Route>

          <Route element={<PrivateRoute />}>
            <Route path={ROUTES.PROFILE} element={withLayout(<ProfilePage />)} />
            <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
          </Route>

          <Route path={ROUTES.SERVER_ERROR} element={<ErrorServerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
