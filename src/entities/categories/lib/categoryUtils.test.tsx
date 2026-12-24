import { describe, it, expect } from 'vitest'
import {
  getSubcategoryById,
  getSkillTagItemBySubcategoryId,
  getSkillTagItemsBySubcategoriesId,
  getTeachSkills,
} from './categoryUtils'

describe('getSubcategoryById', () => {
  it('находит подкатегорию по id', () => {
    expect(getSubcategoryById('video-editing')?.name).toBe('Видеомонтаж')
  })

  it('возвращает undefined для неизвестного id', () => {
    expect(getSubcategoryById('unknown-id')).toBeUndefined()
  })
})

describe('getSkillTagItemBySubcategoryId', () => {
  it('возвращает SkillTagItem { id, name, categoryId }', () => {
    expect(getSkillTagItemBySubcategoryId('video-editing')).toEqual({
      id: 'video-editing',
      name: 'Видеомонтаж',
      categoryId: 'art',
    })
  })

  it('возвращает null для неизвестного id', () => {
    expect(getSkillTagItemBySubcategoryId('unknown-id')).toBeNull()
  })
})

describe('getSkillTagItemsBySubcategoriesId', () => {
  it('маппит массив id в SkillTagItem[]', () => {
    expect(
      getSkillTagItemsBySubcategoriesId(['video-editing', 'english']),
    ).toEqual([
      { id: 'video-editing', name: 'Видеомонтаж', categoryId: 'art' },
      { id: 'english', name: 'Английский', categoryId: 'languages' },
    ])
  })

  it('отбрасывает неизвестные id', () => {
    expect(
      getSkillTagItemsBySubcategoriesId(['video-editing', 'unknown-id']),
    ).toEqual([
      { id: 'video-editing', name: 'Видеомонтаж', categoryId: 'art' },
    ])
  })

  it('возвращает пустой массив для пустого входа', () => {
    expect(getSkillTagItemsBySubcategoriesId([])).toEqual([])
  })
})

describe('getTeachSkills', () => {
  const skills = [
    {
      id: 's1',
      authorId: 'u1',
      title: 'Игра на барабанах',
      subcategoryId: 'music-and-sound',
    },
    {
      id: 's2',
      authorId: 'u2',
      title: 'Фотография',
      subcategoryId: 'photography',
    },
    {
      id: 's3',
      authorId: 'u1',
      title: 'Неизвестный навык',
      subcategoryId: 'unknown-id',
    },
  ]

  it('берёт только навыки указанного автора и name = title', () => {
    expect(getTeachSkills(skills, 'u1')).toEqual([
      { id: 's1', name: 'Игра на барабанах', categoryId: 'art' },
    ])
  })

  it('не включает навыки других авторов', () => {
    const result = getTeachSkills(skills, 'u1')
    expect(result.some((s) => s.name === 'Фотография')).toBe(false)
  })

  it('пропускает навыки с неизвестным subcategoryId', () => {
    expect(
      getTeachSkills(
        [
          {
            id: 's4',
            authorId: 'u1',
            title: 'Что-то',
            subcategoryId: 'unknown-id',
          },
        ],
        'u1',
      ),
    ).toEqual([])
  })

  it('возвращает пустой массив, если навыков у автора нет', () => {
    expect(getTeachSkills([], 'u1')).toEqual([])
  })
})
