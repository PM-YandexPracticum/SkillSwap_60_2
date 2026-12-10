import { cities } from '../model/cities'
import type { City } from '../model/types'

export function getCityById(id: string): City | undefined {
  return cities.find((city) => city.id === id)
}
