import type { UserCardFullProps } from '@/components/UserCardFull/types'

export const favoriteCardsMock: UserCardFullProps[] = [
  {
    id: 'u8',
    name: 'Виктория',
    avatarUrl: '/avatars/viktoria.jpg',
    location: 'Красноярск, 30 лет',
    gender: 'female',
    teachSkills: [
      { id: 'music-and-sound', name: 'Музыка и звук', categoryId: 'art' },
    ],
    learnSubcategories: [
      { id: 'time-management', name: 'Тайм-менеджмент', categoryId: 'business' },
      { id: 'yoga-and-meditation', name: 'Йога и медитация', categoryId: 'health' },
      { id: 'english', name: 'Английский', categoryId: 'languages' },
      { id: 'photography', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u9',
    name: 'Елизавета',
    avatarUrl: '/avatars/elizaveta.jpg',
    location: 'Пермь, 25 лет',
    gender: 'female',
    teachSkills: [
      { id: 'photography', name: 'Фотография', categoryId: 'art' },
    ],
    learnSubcategories: [
      { id: 'spanish', name: 'Испанский', categoryId: 'languages' },
      { id: 'yoga-and-meditation', name: 'Йога и медитация', categoryId: 'health' },
    ],
    isLiked: true,
  },
  {
    id: 'u10',
    name: 'Виктория',
    avatarUrl: '/avatars/aleksandrina.jpg',
    location: 'Казань, 31 год',
    gender: 'female',
    teachSkills: [
      { id: 'english', name: 'Английский', categoryId: 'languages' },
    ],
    learnSubcategories: [
      { id: 'music-and-sound', name: 'Музыка и звук', categoryId: 'art' },
      { id: 'cooking', name: 'Приготовление еды', categoryId: 'home' },
    ],
    isLiked: true,
  },
  {
    id: 'u11',
    name: 'Елена',
    avatarUrl: '/avatars/elena.jpg',
    location: 'Москва, 28 лет',
    gender: 'female',
    teachSkills: [
      { id: 'time-management', name: 'Тайм-менеджмент', categoryId: 'business' },
    ],
    learnSubcategories: [
      { id: 'music-and-sound', name: 'Музыка и звук', categoryId: 'art' },
      { id: 'mindfulness', name: 'Осознанность', categoryId: 'health' },
    ],
    isLiked: true,
  },
  {
    id: 'u12',
    name: 'Константин',
    avatarUrl: '/avatars/konstantin.jpg',
    location: 'Санкт-Петербург, 36 лет',
    gender: 'male',
    teachSkills: [
      { id: 'cooking', name: 'Приготовление еды', categoryId: 'home' },
    ],
    learnSubcategories: [
      { id: 'english', name: 'Английский', categoryId: 'languages' },
      { id: 'photography', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u13',
    name: 'София',
    avatarUrl: '/avatars/sofia.jpg',
    location: 'Новосибирск, 24 года',
    gender: 'female',
    teachSkills: [
      { id: 'yoga-and-meditation', name: 'Йога и медитация', categoryId: 'health' },
    ],
    learnSubcategories: [
      { id: 'music-and-sound', name: 'Музыка и звук', categoryId: 'art' },
      { id: 'time-management', name: 'Тайм-менеджмент', categoryId: 'business' },
    ],
    isLiked: true,
  },
  {
    id: 'u14',
    name: 'Екатерина',
    avatarUrl: '/avatars/anna.jpg',
    location: 'Екатеринбург, 33 года',
    gender: 'female',
    teachSkills: [
      { id: 'photography', name: 'Фотография', categoryId: 'art' },
    ],
    learnSubcategories: [
      { id: 'cooking', name: 'Приготовление еды', categoryId: 'home' },
      { id: 'spanish', name: 'Испанский', categoryId: 'languages' },
    ],
    isLiked: true,
  },
  {
    id: 'u15',
    name: 'Дарья',
    avatarUrl: '/avatars/aleksandra-ekaterina-maria.jpg',
    location: 'Краснодар, 26 лет',
    gender: 'female',
    teachSkills: [
      { id: 'music-and-sound', name: 'Музыка и звук', categoryId: 'art' },
    ],
    learnSubcategories: [
      { id: 'yoga-and-meditation', name: 'Йога и медитация', categoryId: 'health' },
      { id: 'english', name: 'Английский', categoryId: 'languages' },
    ],
    isLiked: true,
  },
  {
    id: 'u16',
    name: 'Алла',
    avatarUrl: '/avatars/maria.jpg',
    location: 'Волгоград, 22 года',
    gender: 'female',
    teachSkills: [
      { id: 'yoga-and-meditation', name: 'Йога и медитация', categoryId: 'health' },
    ],
    learnSubcategories: [
      { id: 'time-management', name: 'Тайм-менеджмент', categoryId: 'business' },
      { id: 'photography', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
]
