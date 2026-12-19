import type { UserCardFullProps } from '@/components/UserCardFull/types'

const defaultTeachSkills = [
  { id: 'teach-1', name: 'Игра на барабанах', categoryId: 'art' },
] as const

const defaultLearnSubcategories = [
  { id: 'learn-1', name: 'Тайм менеджмент', categoryId: 'business' },
  { id: 'learn-2', name: 'Медитация', categoryId: 'health' },
] as const

export const favoriteCardsMock: UserCardFullProps[] = [
  {
    id: 'u8',
    name: 'Виктория',
    avatarUrl: '/avatars/viktoria.jpg',
    location: 'Кемерово, 30 лет',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's1' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l1-1' },
      { ...defaultLearnSubcategories[1], id: 'l1-2' },
      { id: 'l1-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l1-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u9',
    name: 'Елизавета',
    avatarUrl: '/avatars/elizaveta.jpg',
    location: 'Владивосток, 25 лет',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's2' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l2-1' },
      { ...defaultLearnSubcategories[1], id: 'l2-2' },
      { id: 'l2-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l2-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u10',
    name: 'Виктория',
    avatarUrl: '/avatars/aleksandrina.jpg',
    location: 'Сочи, 31 год',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's3' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l3-1' },
      { ...defaultLearnSubcategories[1], id: 'l3-2' },
      { id: 'l3-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l3-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u11',
    name: 'Елена',
    avatarUrl: '/avatars/elena.jpg',
    location: 'Красноярск, 28 лет',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's4' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l4-1' },
      { ...defaultLearnSubcategories[1], id: 'l4-2' },
      { id: 'l4-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l4-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u12',
    name: 'Константин',
    avatarUrl: '/avatars/konstantin.jpg',
    location: 'Иркутск, 36 лет',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's5' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l5-1' },
      { ...defaultLearnSubcategories[1], id: 'l5-2' },
      { id: 'l5-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l5-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u13',
    name: 'София',
    avatarUrl: '/avatars/sofia.jpg',
    location: 'Абакан, 24 года',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's6' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l6-1' },
      { ...defaultLearnSubcategories[1], id: 'l6-2' },
      { id: 'l6-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l6-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u14',
    name: 'Екатерина',
    avatarUrl: '/avatars/anna.jpg',
    location: 'Пермь, 33 года',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's7' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l7-1' },
      { ...defaultLearnSubcategories[1], id: 'l7-2' },
      { id: 'l7-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l7-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u15',
    name: 'Дарья',
    avatarUrl: '/avatars/aleksandra-ekaterina-maria.jpg',
    location: 'Ярославль, 26 лет',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's8' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l8-1' },
      { ...defaultLearnSubcategories[1], id: 'l8-2' },
      { id: 'l8-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l8-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
  {
    id: 'u16',
    name: 'Алла',
    avatarUrl: '/avatars/maria.jpg',
    location: 'Архангельск, 22 года',
    teachSkills: [{ ...defaultTeachSkills[0], id: 's9' }],
    learnSubcategories: [
      { ...defaultLearnSubcategories[0], id: 'l9-1' },
      { ...defaultLearnSubcategories[1], id: 'l9-2' },
      { id: 'l9-3', name: 'Английский', categoryId: 'languages' },
      { id: 'l9-4', name: 'Фотография', categoryId: 'art' },
    ],
    isLiked: true,
  },
]
