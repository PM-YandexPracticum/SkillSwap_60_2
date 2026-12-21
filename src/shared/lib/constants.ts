export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  ALL_SKILLS: '/skills',
  SKILL: '/skill/:id',
  PROFILE: '/profile',
  FAVORITES: '/favorites',
  LOGIN: '/login',
  REGISTER: '/register',
  SERVER_ERROR: '/500',
} as const

export const SKILL_CATEGORIES = [
  'Программирование',
  'Дизайн',
  'Языки',
  'Музыка',
  'Спорт',
  'Кулинария',
  'Фото и видео',
  'Бизнес',
  'Другое',
] as const

export const LOCAL_STORAGE_KEYS = {
  AUTH_USER: 'skillswap_auth_user',
  REGISTRATIONS: 'skillswap_registrations',
  FAVORITES: 'skillswap_favorites',
  REQUESTS: 'skillswap_requests',
  NOTIFICATIONS: 'skillswap_notifications',
  THEME: 'skillswap_theme',
  USER_UPDATES: 'skillswap_user_updates',
  CREDENTIAL_UPDATES: 'skillswap_credential_updates',
} as const
