import { describe, expect, it } from 'vitest'
import { cities } from '../model/cities'
import { getCityById } from './cityUtils'

describe('city entities', () => {
  it('contains at least 15 cities with unique ids', () => {
    expect(cities.length).toBeGreaterThanOrEqual(15)
    expect(new Set(cities.map((city) => city.id)).size).toBe(cities.length)
  })

  it('returns the city by id', () => {
    expect(getCityById('moscow')).toEqual({ id: 'moscow', name: 'Москва' })
  })

  it('returns undefined for an unknown id', () => {
    expect(getCityById('unknown-city')).toBeUndefined()
  })
})
