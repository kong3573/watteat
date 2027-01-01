import type { MenuItem } from '@/types/menu';

function compactName(value: string): string {
  return value.replace(/\s+/g, '');
}

function nameGrams(value: string): Set<string> {
  const text = compactName(value);
  const grams = new Set<string>();
  for (let i = 0; i < text.length - 1; i += 1) {
    grams.add(text.slice(i, i + 2));
  }
  return grams;
}

function isTteokSoup(name: string): boolean {
  return /떡국|떡만두|떡만둣/.test(name);
}

/** Same-category menus, preferring shared name pieces so 떡국 pages link to each other. */
export function pickRelatedMenus(menu: MenuItem, all: MenuItem[], limit = 3): MenuItem[] {
  const source = nameGrams(menu.name);
  return all
    .filter((item) => item.category === menu.category && item.id !== menu.id)
    .map((item) => {
      let score = 0;
      const target = nameGrams(item.name);
      for (const gram of source) {
        if (target.has(gram)) score += 5;
      }
      if (isTteokSoup(menu.name) && isTteokSoup(item.name)) score += 20;
      if (/매생이/.test(menu.name) && /매생이/.test(item.name)) score += 12;
      if (/굴/.test(menu.name) && /굴/.test(item.name)) score += 8;
      score += item.tags.filter((tag) => menu.tags.includes(tag)).length;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id))
    .slice(0, limit)
    .map((row) => row.item);
}
