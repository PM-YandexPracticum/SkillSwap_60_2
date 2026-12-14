import { getCityById } from '@/entities/city'

const pluralizeYears = (n: number): string => {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return 'год'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'года'
  return 'лет'
}

export const getAge = (birthDate: string, now: Date = new Date()): number => {
  const birth = new Date(birthDate)
  let age = now.getFullYear() - birth.getFullYear()
  const m = now.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
    age--
  }
  return age
}

export const formatLocation = (cityId: string, birthDate: string): string => {
  const city = getCityById(cityId)
  const age = getAge(birthDate)
  const ageStr = `${age} ${pluralizeYears(age)}`
  return city ? `${city.name}, ${ageStr}` : ageStr
}
