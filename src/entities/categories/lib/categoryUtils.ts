import { subcategories } from '../model/subcategories';
import { categories } from '../model/categories';
import type { Category, SubCategory } from '../model/types';

export function getSubcategoriesByCategoryId(
  categoryId: string | null,
): readonly SubCategory[] {
  return categoryId === null
    ? subcategories
    : subcategories.filter((item) => item.categoryId === categoryId);
}

export function getCategoryBySubcategoryId(
  subcategoryId: string,
): Category | undefined {
  const subcategory = subcategories.find((item) => item.id === subcategoryId);

  if (!subcategory) {
    return undefined;
  }

  return categories.find((category) => category.id === subcategory.categoryId);
}