import {    ICard   } from '../model/types';
import avatar1 from '../../../shared/assets/images/createSkillPage/Ilona.jpg';
import avatar2 from '../../../shared/assets/images/createSkillPage/mihail.jpg';
import avatar3 from '../../../shared/assets/images/createSkillPage/Marya.jpg';
import avatar4 from '../../../shared/assets/images/createSkillPage/Viktoria.jpg';



export const cardMembersMock: ICard[] = [
    {
        id: "s1",
        name: "Илона",
        description: "Екатеринбург, 33 года",
        image: avatar1,
        canCatch: ["Английский язык"],
         wantsToLearn: [
            "Тайм менеджмент", 
            "Медитация", 
            "Психология", 
            "Рисование" 
        ],
    },
     {
        id: "s2",
        name: "Михаил",
        description: "Новосибирск, 29 лет",
        image: avatar2,
        canCatch: ["Английский язык"],
         wantsToLearn: [
            "Тайм менеджмент", 
            "Медитация", 
            "Психология", 
            "Рисование" 
        ],
    },
     {
        id: "s3",
        name: "Мария",
        description: "Краснодар, 21 год",
        image: avatar3,
        canCatch: ["Английский язык"],
         wantsToLearn: [
            "Тайм менеджмент", 
            "Медитация", 
            "Психология", 
            "Рисование" 
        ],
    },
     {
        id: "s4",
        name: "Виктория",
        description: "Кемерово, 30 лет",
        image: avatar4,
        canCatch: ["Английский язык"],
         wantsToLearn: [
            "Тайм менеджмент", 
            "Медитация", 
            "Психология", 
            "Рисование" 
        ],
    },
]