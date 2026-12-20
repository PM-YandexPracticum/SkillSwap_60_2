import type {ICard} from "../../entities/skill/model/types";
import type {SkillTagItem, UserCardFullProps} from '../../entities/skill/model/types';


const toSkillTag = (name: string): SkillTagItem => ({
    id: name.toLowerCase().replace(/\s+/g, '-'),
    name,
    categoryId: "other",
})


export const mapCardToUserCardFull = (card: ICard): UserCardFullProps => ({
    id: card.id,
    name: card.name,
    avatarUrl: card.image,
    location: card.description, 
    teachSkills: card.canCatch.map(toSkillTag),
    learnSubcategories: card.wantsToLearn.map(toSkillTag),
    isLiked: false,
})
