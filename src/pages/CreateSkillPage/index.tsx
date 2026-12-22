// TODO: реализовать страницу CreateSkillPage
import {Header} from '../../widgets/Header/Header';
import {Footer} from '../../widgets/Footer/Footer';
import {Section} from '../../components/ui/Section';
import {SkillsSlider} from '../../widgets/SkillsSlider/SkillsSlider';
import {SkillDetails} from '../../components/SkillDetails/SkillDetails';
import {SkillAuthorCard} from '../../widgets/SkillAuthorCard/SkillAuthorCard';
import { cardsMembersMock, cardMockDetail } from '../../entities/skill/index.ts';
import {Button} from '../../components/ui/Button/index';
import {  mapCardToUserCardFull } from '../../shared/lib/mapCardToUserCardFull.ts';
import clock from "../../shared/assets/icons/clock.svg";
import styles from './createSkillPage.module.css';
import avatarAuthorCard from '../../../public/avatars/ivan.jpg';

export default function CreateSkillPage() {
  const users = cardsMembersMock.map(mapCardToUserCardFull);
  const mockDataAuthorCard = { 
    id: '1',
    name: "Иван",
    avatarUrl: avatarAuthorCard,
    location: "Санкт-Петербург, 34 года",
    about: "Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое",
    teachSkills: [
      { 
        id: '1',
        name: 'Игры на барабанах',
        categoryId: 'music'
      },
    ],
    learnSubcategories: [
      {
        id: "2",
        name: "Тайм менеджент", 
        categoryId: "business",
      },
      {
          id: "3",
        name: "Медитация", 
        categoryId: "home",
      }
    ],
  }
  return (
    <main>
          <Header />
          <Section  >
            <div className={styles.createSkillPageContainer}>
              <div className={styles.createSkillPageContent}>
              <SkillAuthorCard 
              id={mockDataAuthorCard.id} 
              name={mockDataAuthorCard.name} 
              avatarUrl={mockDataAuthorCard.avatarUrl} 
              location={mockDataAuthorCard.location} 
              about={mockDataAuthorCard.about}
              learnSubcategories={mockDataAuthorCard.learnSubcategories}
              teachSkills={mockDataAuthorCard.teachSkills}
              />
            <SkillDetails title={cardMockDetail.title} 
            category={cardMockDetail.category} 
            subcategory={cardMockDetail.subcategory} 
            description={cardMockDetail.description} 
            images={cardMockDetail.images} 
            isLiked={cardMockDetail.isLiked} 
            onLike onShare onMenu 
            actionButton={
              <Button variant={"outline"} size={"form"} className={styles.skillCreatePageButton}>
              <img src={clock} alt="clock0" />
              Обмен предложен
            </Button>
          }
             />
              </div>
            <SkillsSlider cards={users} />
            </div>
            </Section>
          <Footer />
    </main>
  )
}
