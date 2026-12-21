import { AppHeader } from '@/widgets/Header/AppHeader'
import { Footer } from '@/widgets/Footer/Footer'
import { SkillsDirectory } from '@/widgets/SkillsDirectory/ui/SkillsDirectory'
import styles from './AllSkillsPage.module.css'

export function AllSkillsPage() {
  return (
    <div className={styles.page}>
      <AppHeader />

      <main className={styles.main}>
        <div className={styles.sheet}>
          <SkillsDirectory variant="page" />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AllSkillsPage
