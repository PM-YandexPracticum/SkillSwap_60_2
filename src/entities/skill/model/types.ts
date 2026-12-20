export interface ICards { 
    id: string,
    name: string,
    description: string,
    image: string,
    canCatch: string[],
    wantsToLearn: string[]                     
}

export interface ICardDetails { 
        idSkill: string,
        titleSkill: string,
        category: string,
        subcategory: string,
        descriptionSkill: string,
        image: string[],
        likesCount: number,
        isLiked: boolean,
        actionButton: ReactNode,
}