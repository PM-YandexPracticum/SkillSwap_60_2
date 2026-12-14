import { SubCategory } from './types'

export const subcategories: readonly SubCategory[] = [
  // Бизнес и карьера
  { id: 'team-management', categoryId: 'business', name: 'Управление командой' },
  { id: 'marketing', categoryId: 'business', name: 'Маркетинг и реклама' },
  { id: 'sales-and-negotiations', categoryId: 'business', name: 'Продажи и переговоры' },
  { id: 'personal-brand', categoryId: 'business', name: 'Личный бренд' },
  { id: 'resume-and-interview', categoryId: 'business', name: 'Резюме и собеседование' },
  { id: 'time-management', categoryId: 'business', name: 'Тайм-менеджмент' },
  { id: 'project-management', categoryId: 'business', name: 'Проектное управление' },
  { id: 'entrepreneurship', categoryId: 'business', name: 'Предпринимательство' },

  // Творчество и искусство
  { id: 'drawing-and-illustration', categoryId: 'art', name: 'Рисование и иллюстрация' },
  { id: 'photography', categoryId: 'art', name: 'Фотография' },
  { id: 'video-editing', categoryId: 'art', name: 'Видеомонтаж' },
  { id: 'music-and-sound', categoryId: 'art', name: 'Музыка и звук' },
  { id: 'acting', categoryId: 'art', name: 'Актёрское мастерство' },
  { id: 'creative-writing', categoryId: 'art', name: 'Креативное письмо' },
  { id: 'art-therapy', categoryId: 'art', name: 'Арт-терапия' },
  { id: 'decor-and-diy', categoryId: 'art', name: 'Декор и DIY' },

  // Иностранные языки
  { id: 'english', categoryId: 'languages', name: 'Английский' },
  { id: 'french', categoryId: 'languages', name: 'Французский' },
  { id: 'spanish', categoryId: 'languages', name: 'Испанский' },
  { id: 'german', categoryId: 'languages', name: 'Немецкий' },
  { id: 'chinese', categoryId: 'languages', name: 'Китайский' },
  { id: 'japanese', categoryId: 'languages', name: 'Японский' },
  {
    id: 'language-exam-preparation',
    categoryId: 'languages',
    name: 'Подготовка к экзаменам (IELTS, TOEFL)',
  },

  // Образование и развитие
  { id: 'personal-development', categoryId: 'education', name: 'Личностное развитие' },
  { id: 'learning-skills', categoryId: 'education', name: 'Навыки обучения' },
  { id: 'cognitive-techniques', categoryId: 'education', name: 'Когнитивные техники' },
  { id: 'speed-reading', categoryId: 'education', name: 'Скорочтение' },
  { id: 'teaching-skills', categoryId: 'education', name: 'Навыки преподавания' },
  { id: 'coaching', categoryId: 'education', name: 'Коучинг' },

  // Дом и уют
  { id: 'cleaning-and-organization', categoryId: 'home', name: 'Уборка и организация' },
  { id: 'household-finances', categoryId: 'home', name: 'Домашние финансы' },
  { id: 'cooking', categoryId: 'home', name: 'Приготовление еды' },
  { id: 'houseplants', categoryId: 'home', name: 'Домашние растения' },
  { id: 'home-repair', categoryId: 'home', name: 'Ремонт' },
  { id: 'home-storage', categoryId: 'home', name: 'Хранение вещей' },

  // Здоровье и лайфстайл
  { id: 'yoga-and-meditation', categoryId: 'health', name: 'Йога и медитация' },
  { id: 'nutrition-and-healthy-living', categoryId: 'health', name: 'Питание и ЗОЖ' },
  { id: 'mental-health', categoryId: 'health', name: 'Ментальное здоровье' },
  { id: 'mindfulness', categoryId: 'health', name: 'Осознанность' },
  { id: 'physical-training', categoryId: 'health', name: 'Физические тренировки' },
  { id: 'sleep-and-recovery', categoryId: 'health', name: 'Сон и восстановление' },
  { id: 'work-life-balance', categoryId: 'health', name: 'Баланс жизни и работы' },
]
