// TODO: реализовать страницу CreateSkillPage
import {Header} from '../../widgets/Header/Header';
import {Footer} from '../../widgets/Footer/Footer';
import {Section} from '../../components/ui/Section';
import {SkillsSlider} from '../../widgets/SkillsSlider/SkillsSlider';
import { cardMembersMock } from '../../entities/skill/index.ts';
import {  mapCardToUserCardFull } from '../../shared/lib/mapCardToUserCardFull.ts';
export default function CreateSkillPage() {
  const users = cardMembersMock.map(mapCardToUserCardFull);

  return (
    <main>
          <Header />
          <Section  >
            <SkillsSlider cards={users} />
            </Section>
          <Footer />
    </main>
  )
}
