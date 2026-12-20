// TODO: реализовать страницу CreateSkillPage
import {Header} from '../../widgets/Header/Header';
import {Footer} from '../../widgets/Footer/Footer';
import {Section} from '../../components/ui/Section';
import {SkillsSlider} from '../../widgets/SkillsSlider/SkillsSlider';
import {SkillDetails} from '../../components/SkillDetails/SkillDetails';
import { cardsMembersMock, cardMockDetail } from '../../entities/skill/index.ts';
import {  mapCardToUserCardFull } from '../../shared/lib/mapCardToUserCardFull.ts';
import {IconButton} from '../../components/ui/iconbutton/IconButton';
export default function CreateSkillPage() {
  const users = cardsMembersMock.map(mapCardToUserCardFull);
  return (
    <main>
          <Header />
          <Section  >
            <SkillDetails title={cardMockDetail.title} category={cardMockDetail.category} subcategory={cardMockDetail.subcategory} description={cardMockDetail.description} images={cardMockDetail.images} isLiked={cardMockDetail.isLiked} onLike onShare onMenu  />
            <SkillsSlider cards={users} />
            </Section>
          <Footer />
    </main>
  )
}
