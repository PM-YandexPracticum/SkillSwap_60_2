import type { PropsWithChildren } from 'react'
import styles from './ErrorPageLayout.module.css'

export function ErrorPageLayout({ children }: PropsWithChildren) {
  return (
    <div className={styles.layout}>
      {children}
    </div>
  )
}
