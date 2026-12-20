import {    ICards, ICardDetails   } from '../model/types';
import avatar1 from '../../../shared/assets/images/createSkillPage/Ilona.jpg';
import avatar2 from '../../../shared/assets/images/createSkillPage/mihail.jpg';
import avatar3 from '../../../shared/assets/images/createSkillPage/Marya.jpg';
import avatar4 from '../../../shared/assets/images/createSkillPage/Viktoria.jpg';

import photo1 from '../../../shared/assets/images/createSkillPage/skillDetails/photo1.jpg';
import photo2 from '../../../shared/assets/images/createSkillPage/skillDetails/photo2.jpg';
import photo3 from '../../../shared/assets/images/createSkillPage/skillDetails/photo3.jpg';
import photo4 from '../../../shared/assets/images/createSkillPage/skillDetails/photo4.jpg';

export const cardsMembersMock: ICards[] = [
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

export const cardMockDetail: ICardDetails = 
    {
        title: "Игра на барабанах",
         category: "Творчество и искусство",
        subcategory: "Музыка и звук",
        description: "Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене с живыми группами. Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, импровизировать и звучать уверенно даже без паритуры",
        images: [
            photo1,
            photo2,
            photo3,
            photo4,
        ],
         likesCount: 0,
        isLiked: false,
    }
