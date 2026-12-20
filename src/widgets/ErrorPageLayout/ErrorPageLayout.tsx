import type { PropsWithChildren } from 'react'
import { Footer } from '@/widgets/Footer'
import { AppHeader } from '@/widgets/Header/AppHeader'
import styles from './ErrorPageLayout.module.css'

export function ErrorPageLayout({ children }: PropsWithChildren) {
  return (
    <div className={styles.layout}>
      <AppHeader />
      {children}
      <Footer />
    </div>
  )
}
