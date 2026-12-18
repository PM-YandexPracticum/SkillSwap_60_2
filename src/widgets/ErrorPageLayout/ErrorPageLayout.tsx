import { useEffect, useState, type PropsWithChildren } from 'react'
import { fetchUserById } from '@/api/users'
import { clearAuthUser, getAuthUser } from '@/features/auth/model/authUtils'
import type { User } from '@/shared/types'
import { Footer } from '@/widgets/Footer'
import { Header } from '@/widgets/Header/Header'
import styles from './ErrorPageLayout.module.css'

export function ErrorPageLayout({ children }: PropsWithChildren) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {
    const authUser = getAuthUser()
    if (!authUser) return

    let active = true
    fetchUserById(authUser.id)
      .then((user) => {
        if (active) setCurrentUser(user ?? null)
      })
      .catch(() => {
        if (active) setCurrentUser(null)
      })

    return () => {
      active = false
    }
  }, [])

  const handleLogout = () => {
    clearAuthUser()
    setCurrentUser(null)
  }

  return (
    <div className={styles.layout}>
      <Header currentUser={currentUser} onLogout={handleLogout} />
      {children}
      <Footer />
    </div>
  )
}
