import styles from './AboutPage.module.css'
import { teamMembersMock } from '@/entities/teamMember'
import { AppHeader } from '@/widgets/Header/AppHeader'
import { Footer } from '@/widgets/Footer'
import githubLogo from '@/shared/assets/images/aboutPage/about_page_github_logo.png'

export default function AboutPage() {
  return (
    <>
      <AppHeader />
      <main className={styles.aboutPage}>
        <div className={styles.aboutPageContainer}>
          <h1 className={styles.aboutPageTitle}>Команда разработчиков SkillSwap</h1>
          <div className={styles.aboutPageList}>
            {teamMembersMock.map((member) => (
              <article key={member.id} className={styles.aboutPageItem}>
                <div className={styles.aboutPageItemTop}>
                  <div className={styles.aboutPageItemImage}>
                    <img src={member.avatar} alt={`Аватар ${member.name}`} loading="lazy" width={100} height={100} />
                  </div>
                  <div className={styles.aboutPageItemPerson}>
                    <h2 className={styles.aboutPageItemPersonTitle}>{member.name}</h2>
                    <p className={styles.aboutPageItemPersonRole}>Роль в проекте: {member.role}</p>
                  </div>
                </div>
                <div className={styles.aboutPageItemDescriptionBlock}>
                  <p>Обо мне:</p>
                  <p>{member.about}</p>
                </div>
                <div className={`${styles.aboutPageItemDescriptionBlock} ${styles.aboutPageItemFeedback}`}>
                  <p>Связаться со мной:</p>
                  <div className={styles.aboutPageItemGithubLink}>
                    <img src={githubLogo} alt="Github logo" aria-hidden="true"/>
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub профиль ${member.name}`}
                    >
                      {member.githubUrl}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer/>
    </>
  );
}
