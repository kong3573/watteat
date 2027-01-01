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

export interface RecipeServing {
  yield: string;
  faqKo: string;
  faqEn: string;
}

function ingredientText(menu: MenuItem): string {
  return menu.ingredients.map((item) => `${item.name} ${item.amount}`).join(' ');
}

function gramsIn(text: string): number[] {
  return [...text.matchAll(/(\d+(?:\.\d+)?)\s*(kg|g)/gi)].map((match) => {
    const value = Number(match[1]);
    return match[2].toLowerCase() === 'kg' ? value * 1000 : value;
  });
}

/** Serving size taken from the recipe's own amounts, not a blanket 2-person default. */
export function recipeServing(menu: MenuItem): RecipeServing {
  const name = menu.name;
  const amounts = ingredientText(menu);
  const blob = `${name} ${menu.description} ${amounts}`;

  if (/김치/.test(name) && !/찌개|볶음|전골|전$|삼합/.test(name)) {
    return {
      yield: '반찬 1접시',
      faqKo: '적힌 재료는 반찬 한 접시 분량이에요.',
      faqEn: 'The listed amounts make one side-dish plate.',
    };
  }

  if (/장조림|두부조림/.test(name)) {
    return {
      yield: '반찬 1접시',
      faqKo: '적힌 재료는 밥반찬으로 여러 번 나눠 먹기 좋은 한 접시 분량이에요.',
      faqEn: 'The listed amounts make one side-dish plate for several meals.',
    };
  }

  const solo =
    menu.category === 'diet' ||
    /즉석밥 1개|라면 1봉|진라면.*1봉|1인 가구|1인분 해장|돈카츠:1장|등심돈카츠 1장/.test(blob) ||
    (menu.category === 'easy_cook' &&
      /1팩|1봉|1개|1캔/.test(amounts) &&
      !/400g|500g|800g|1kg/.test(amounts));

  if (solo) {
    return {
      yield: '1인분',
      faqKo: '적힌 재료는 혼자서 먹기 좋은 1인분이에요.',
      faqEn: 'The listed amounts are for one person.',
    };
  }

  if (/찬밥 3공기|밥 3공기/.test(blob)) {
    return {
      yield: '3인분',
      faqKo: '적힌 재료는 셋이 나눠 먹기 좋은 3인분이에요.',
      faqEn: 'The listed amounts serve three.',
    };
  }

  const meatAmounts = menu.ingredients
    .filter((item) => !/뼈|육수|사골/.test(item.name))
    .map((item) => `${item.name} ${item.amount}`)
    .join(' ');
  const heavyMeat = gramsIn(meatAmounts).some((grams) => grams >= 800) || /1kg/.test(meatAmounts);
  if (heavyMeat || /국민함박/.test(name)) {
    return {
      yield: '3~4인분',
      faqKo: '적힌 재료는 서너 명이 나눠 먹기 좋은 양이에요.',
      faqEn: 'The listed amounts serve three or four people.',
    };
  }

  return {
    yield: '2인분',
    faqKo: '적힌 재료는 둘이 나눠 먹기 좋은 2인분이에요.',
    faqEn: 'The listed amounts serve two.',
  };
}

export function recipeYield(menu: MenuItem): string {
  return recipeServing(menu).yield;
}

export function recipeDatePublished(menu: MenuItem): string | undefined {
  const raw = menu.tvFeature?.broadcastDate;
  if (!raw) return undefined;
  const [year, month, day] = raw.split('.');
  if (!year || !month || !day) return undefined;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}
