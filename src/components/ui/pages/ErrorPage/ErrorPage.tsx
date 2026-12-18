import { Button } from '../../Button'
import styles from './ErrorPage.module.css'

export interface ErrorPageAction {
  label: string
  onClick: () => void
}

export interface ErrorPageProps {
  image: string
  imageAlt?: string
  title: string
  description: string
  primaryAction: ErrorPageAction
  secondaryAction: ErrorPageAction
}

export function ErrorPage({
  image,
  title,
  imageAlt = title,
  description,
  primaryAction,
  secondaryAction,
}: ErrorPageProps) {
  return (
    <main className={styles.page}>
      <section className={styles.content} aria-labelledby="error-page-title">
        <img className={styles.image} src={image} alt={imageAlt} />
        <h1 className={styles.title} id="error-page-title">
          {title}
        </h1>
        <p className={styles.description}>{description}</p>

        <div className={styles.actions}>
          <Button variant="outline" size="form" onClick={secondaryAction.onClick}>
            {secondaryAction.label}
          </Button>
          <Button size="form" onClick={primaryAction.onClick}>{primaryAction.label}</Button>
        </div>
      </section>
    </main>
  )
}
