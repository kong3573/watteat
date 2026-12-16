import { MenuItem } from '@/types/menu';

const DEFAULT_ORIGIN = 'https://watteat.shop';

export function siteOrigin(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_ORIGIN).replace(/\/$/, '');
}

export function absoluteUrl(assetPath: string | undefined | null): string {
  if (!assetPath) return `${siteOrigin()}/og-image.png`;
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${siteOrigin()}${normalized}`;
}

function showName(menu: MenuItem): string {
  return menu.tvFeature?.showName?.replace(/\s*방영\s*$/, '').trim() ?? '';
}

/** One clean title. A show name already present in the dish name is not repeated. */
export function menuDocumentTitle(menu: MenuItem): string {
  const show = showName(menu);
  let name = menu.name.replace(/\s+/g, ' ').trim();

  if (show) {
    const lead = name.match(/^\[([^\]]+)\]/);
    const leadText = lead?.[1]?.replace(/\s*방영\s*$/, '').trim() ?? '';
    const already =
      (leadText.length > 0 && (leadText.includes(show) || show.includes(leadText))) ||
      name.includes(show);
    if (!already) name = `[${show}] ${name}`;
  }

  name = name.replace(/^(\[[^\]]+\])\s+\1(?:\s+|$)/, '$1 ');
  if (!name.includes('레시피')) name = `${name} 레시피`;
  return name.replace(/\s+/g, ' ').trim();
}

export function menuMetaDescription(menu: MenuItem): string {
  const text = menu.description.replace(/\s+/g, ' ').trim();
  if (text.length <= 150) return text;
  return `${text.slice(0, 147)}…`;
}

const CUISINE: Record<string, string> = {
  korean: '한식',
  western: '양식',
  asian: '아시아 음식',
  diet: '건강식',
  snack: '분식',
  easy_cook: '간편식',
  tv_show: '방송 요리',
};

export function recipeCuisine(menu: MenuItem): string {
  return CUISINE[menu.category] || '한식';
}

export function recipeYield(menu: MenuItem): string {
  if (/김치/.test(menu.name) && !/찌개|볶음|전골|전$/.test(menu.name)) return '반찬 1접시';
  return '2인분';
}

export function recipeDatePublished(menu: MenuItem): string | undefined {
  const raw = menu.tvFeature?.broadcastDate;
  if (!raw) return undefined;
  const [year, month, day] = raw.split('.');
  if (!year || !month || !day) return undefined;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}
