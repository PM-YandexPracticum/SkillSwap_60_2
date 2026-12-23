import { SkillsDirectory } from '@/widgets/SkillsDirectory/ui/SkillsDirectory'
import styles from './AllSkillsPage.module.css'

export function AllSkillsPage() {
  return (
    <main className={styles.main}>
      <div className={styles.sheet}>
        <SkillsDirectory variant="page" />
      </div>
    </main>
  )
}

export default AllSkillsPage
