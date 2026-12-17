import styles from './AuthIllustration.module.css'
import bulbImage from '../../../shared/assets/images/light-bulb.svg'

interface AuthIllustrationProps {
  image?: string
  title: string
  description: string
}

export const AuthIllustration = ({
  image = bulbImage,
  title,
  description,
}: AuthIllustrationProps) => {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} className={styles.image} />
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </div>
  )
}
