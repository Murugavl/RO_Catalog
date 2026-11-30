export type CompareSelectionMap = Record<string, string>;

const STORAGE_KEY = 'ponsri-compare-selections';
const INCLUDED_CATEGORIES_STORAGE_KEY = 'ponsri-compare-included-categories';

export function loadCompareSelections(): CompareSelectionMap {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return {};

  const parsed: unknown = JSON.parse(saved);
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('Saved comparison choices are invalid. Clear them and try again.');
  }

  const selections: CompareSelectionMap = {};
  for (const [categorySlug, productId] of Object.entries(parsed)) {
    if (!categorySlug || typeof productId !== 'string') {
      throw new Error('Saved comparison choices are invalid. Clear them and try again.');
    }
    selections[categorySlug] = productId;
  }
  return selections;
}

export function saveCompareSelections(selections: CompareSelectionMap) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));
}

export function loadIncludedCategories(): string[] | null {
  const saved = window.localStorage.getItem(INCLUDED_CATEGORIES_STORAGE_KEY);
  if (saved === null) return null;

  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || parsed.some((categorySlug) => typeof categorySlug !== 'string' || !categorySlug)) {
    throw new Error('Saved comparison categories are invalid. Clear them and try again.');
  }
  return parsed;
}

export function saveIncludedCategories(categorySlugs: string[]) {
  window.localStorage.setItem(INCLUDED_CATEGORIES_STORAGE_KEY, JSON.stringify(categorySlugs));
}
