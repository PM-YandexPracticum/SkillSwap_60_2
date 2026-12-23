import {useEffect, useState} from 'react';
import {Header} from '../../widgets/Header/Header';
import {Footer} from '../../widgets/Footer/Footer';
import {Section} from '../../components/ui/Section';
import {SkillsSlider} from '../../widgets/SkillsSlider/SkillsSlider';
import {SkillDetails} from '../../components/SkillDetails/SkillDetails';
import {SkillAuthorCard} from '../../widgets/SkillAuthorCard/SkillAuthorCard';
import {Button} from '../../components/ui/Button/index';
import clock from "../../shared/assets/icons/clock.svg";
import styles from './createSkillPage.module.css';

import {  fetchUsers  } from '../../api/users.ts';
import {  fetchSkills } from '../../api/skills.ts';
import {  formatLocation  } from "../../entities/user/lib/userUtils.ts";
import {UserCardProps} from '../../entities/user/lib/userCardProps.ts';

type AuthorCardModel = { 
  id: string;
  name: string;
  avatarUrl: string | null;
  location: string;
  about: string;
  teachSkills: {id: string; name: string; categoryId: string}[];
  learnSubcategories: {id: string; name: string; categoryId: string}[];
}

type skillCardDetails = { 
  id: string;
  title: string;
  subcategoryId: string;
  images: string[];
  description: string;
}

export default function CreateSkillPage() {

  const [users, setUsers] = useState<UserCardProps[]>([]);
  const [author, setAuthor] = useState<AuthorCardModel | null>(null);
  const [skillDetails, setSkillDetails] = useState<skillCardDetails | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const SKILL_ID = 's8';


  useEffect(() => { 
    let cancelled = false;

    (async () => { 
      const [userData, skillsData] = await Promise.all([
        fetchUsers(),
        fetchSkills(),
      ]);

      if (cancelled) return;

      // автор текущего скила
        const currentSkill = skillsData.find((s) => s.id === SKILL_ID);
        if (!currentSkill) return;

      // Находит  пользователя
        const authorUser = userData.find((u) => u.id === currentSkill.authorId);
        if (!authorUser) return;

 // Собирает скиллы пользователя
        const teachSkillsAuthor = skillsData.filter((s) => s.authorId === authorUser.id).map((s) => ({ 
          id: s.id,
          name: s.title,
          categoryId: s.subcategoryId,
      }));

        const learnSubcategories = authorUser.learningSubcategoryIds.map((id) => ({
          id,
          name: id,
          categoryId: '',
        }))

         // собираем все данные вместе
        setAuthor({
          id: authorUser.id,
          name: authorUser.name,
          avatarUrl: authorUser.avatarUrl,
          location: formatLocation(authorUser.cityId, authorUser.birthDate),
          about: authorUser.aboutMe,
          teachSkills:  teachSkillsAuthor,
          learnSubcategories
        })

    // собирает одно большое описание скилла
        setSkillDetails({
            id: currentSkill.id,
            title: currentSkill.title,
            subcategoryId: currentSkill.subcategoryId,
            images: currentSkill.imageUrls,
            description: currentSkill.description,
        })


      // Находит массив пользователей
      const cardsData = userData.map((user) => { 
        const base = toUserCardProps(user);
        const teachSkills = skillsData.filter((skill) => skill.authorId === user.id).map((skill) => ({ 
          id: skill.id,
          name: skill.title,
          categoryId: skill.subcategoryId,
        }));

        // Делает деструктиризацию и возращает новый массив пользователей и начинает отрисовывать из users.json
        return { 
          ...base,
          teachSkills,
          learnSubcategories: user.learningSubcategoryIds.map((id) => ({ 
            id,
            name: id,
            categoryId: '',
          }))
        }
      })
          setUsers(cardsData)
    })();
    return () => { 
      cancelled = true;
    }
  }, []);

 

  return (
    <main>
          <Header />
          <Section  >
            <div className={styles.createSkillPageContainer}>
              <div className={styles.createSkillPageContent}>
                {author && ( 
               <SkillAuthorCard 
              id={author.id} 
              name={author.name} 
              avatarUrl={author.avatarUrl} 
              location={author.location} 
              about={author.about}
              learnSubcategories={author.learnSubcategories}
              teachSkills={author.teachSkills}
              /> 
                )}
                {skillDetails && (
<SkillDetails 
id={skillDetails.id}
                       title={skillDetails.title} 
            subcategory={skillDetails.subcategoryId} 
            description={skillDetails.description} 
            images={skillDetails.images} 
            isLiked={isLiked} 
            onLike ={() => setIsLiked((v) => !v)}
            onShare ={() => {}}
            onMenu={() => {}}
            actionButton={
              <Button variant={"outline"} size={"form"} className={styles.skillCreatePageButton}>
              <img src={clock} alt="clock0" />
              Обмен предложен
            </Button>
          }
             />  
                )}
                       
              </div>
            <SkillsSlider cards={users} />
            </div>
            </Section>
          <Footer />
    </main>
  )
}
