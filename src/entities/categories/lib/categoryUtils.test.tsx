import { describe, it, expect } from 'vitest';
import {
  getSubcategoryById,
  getSkillTagItemBySubcategoryId,
  getSkillTagItemsBySubcategoriesId,
  getTeachSkills,
} from './categoryUtils';

describe('getSubcategoryById', () => {
  it('находит подкатегорию по id', () => {
    expect(getSubcategoryById('video-editing')?.name).toBe('Видеомонтаж');
  });

  it('возвращает undefined для неизвестного id', () => {
    expect(getSubcategoryById('unknown-id')).toBeUndefined();
  });
});

describe('getSkillTagItemBySubcategoryId', () => {
  it('возвращает SkillTagItem { id, name, categoryId }', () => {
    expect(getSkillTagItemBySubcategoryId('video-editing')).toEqual({
      id: 'video-editing',
      name: 'Видеомонтаж',
      categoryId: 'art',
    });
  });

  it('возвращает null для неизвестного id', () => {
    expect(getSkillTagItemBySubcategoryId('unknown-id')).toBeNull();
  });
});

describe('getSkillTagItemsBySubcategoriesId', () => {
  it('маппит массив id в SkillTagItem[]', () => {
    expect(
      getSkillTagItemsBySubcategoriesId(['video-editing', 'english']),
    ).toEqual([
      { id: 'video-editing', name: 'Видеомонтаж', categoryId: 'art' },
      { id: 'english', name: 'Английский', categoryId: 'languages' },
    ]);
  });

  it('отбрасывает неизвестные id', () => {
    expect(
      getSkillTagItemsBySubcategoriesId(['video-editing', 'unknown-id']),
    ).toEqual([{ id: 'video-editing', name: 'Видеомонтаж', categoryId: 'art' }]);
  });

  it('возвращает пустой массив для пустого входа', () => {
    expect(getSkillTagItemsBySubcategoriesId([])).toEqual([]);
  });
});

describe('getTeachSkills', () => {
  const skills = [
    { authorId: 'u1', subcategoryId: 'music-and-sound' },
    { authorId: 'u2', subcategoryId: 'photography' },
    { authorId: 'u1', subcategoryId: 'unknown-id' },
  ];

  it('берёт только навыки указанного автора', () => {
    expect(getTeachSkills(skills, 'u1')).toEqual([
      { id: 'music-and-sound', name: 'Музыка и звук', categoryId: 'art' },
    ]);
  });

  it('не включает навыки других авторов', () => {
    const result = getTeachSkills(skills, 'u1');
    expect(result.some((s) => s.name === 'Фотография')).toBe(false);
  });

  it('пропускает навыки с неизвестным subcategoryId', () => {
    expect(
      getTeachSkills([{ authorId: 'u1', subcategoryId: 'unknown-id' }], 'u1'),
    ).toEqual([]);
  });

  it('возвращает пустой массив, если навыков у автора нет', () => {
    expect(getTeachSkills([], 'u1')).toEqual([]);
  });
});
