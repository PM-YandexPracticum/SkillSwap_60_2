import type { PropsWithChildren } from 'react'
import styles from './ErrorPageLayout.module.css'

export function ErrorPageLayout({ children }: PropsWithChildren) {
  return (
    <main className={styles.layout}>
      {children}
    </main>
  )
}
