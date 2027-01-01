import { MenuItem } from '@/types/menu';
import { recipeServing } from '@/lib/seo';

export interface RecipeGuide {
  tips: string[];
  tipsEn: string[];
  pairing: string;
  pairingEn: string;
  faqs: { q: string; a: string }[];
  faqsEn: { q: string; a: string }[];
}

/** Drop parenthetical amounts so particles follow the ingredient name: 떡국떡(250g) → 떡국떡. */
function particleStem(word: string): string {
  return word.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim() || word.trim();
}

function jongseong(word: string): number {
  const last = [...particleStem(word)].pop() || '';
  const code = last.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return -1;
  return (code - 0xac00) % 28;
}

function topic(word: string): string {
  return jongseong(word) > 0 ? '은' : '는';
}

function direction(word: string): string {
  const jong = jongseong(word);
  return jong > 0 && jong !== 8 ? '으로' : '로';
}

const CATEGORY_LABEL: Record<string, string> = {
  korean: '한식',
  western: '양식',
  asian: '아시안',
  diet: '가벼운 식단',
  snack: '분식·야식',
  easy_cook: '간편식',
  tv_show: '방송 메뉴',
};

function shortDishName(name: string): string {
  const stripped = name.replace(/^\[[^\]]+\]\s*/g, '').replace(/\s+/g, ' ').trim();
  return stripped || '이 요리';
}

function dishText(menu: MenuItem): string {
  return `${menu.name} ${menu.nameEn} ${menu.tags.join(' ')}`;
}

function isDessertOrDrink(menu: MenuItem): boolean {
  return /티라미수|하이볼|디저트|케이크|쿠키|음료|에이드|스무디|라떼|크림스프|요거트/.test(dishText(menu));
}

function isNoodle(menu: MenuItem): boolean {
  return /국수|라면|파스타|우동|소바|칼국수|짬뽕|라멘|짜장|비빔면|냉면|쫄면|막국수|파스타|noodle|pasta|ramen|udon|soba/.test(
    dishText(menu)
  );
}

function isSoupStewOrRice(menu: MenuItem): boolean {
  return /찌개|전골|나베|탕|죽|국밥|덮밥|볶음밥|비빔밥|솥밥|리조또|수프|스프|떡국|뭇국|미역국|순대국|곰탕|설렁탕|육개장/.test(
    dishText(menu)
  ) || /(?:^|[^가-힣])국(?:$|[^수])/.test(menu.name);
}

function isSoupBroth(menu: MenuItem): boolean {
  return /찌개|전골|나베|탕|죽|국밥|수프|스프|떡국|뭇국|미역국|순대국|곰탕|설렁탕|육개장|라면|칼국수/.test(dishText(menu))
    || /(?:^|[^가-힣])국(?:$|[^수])/.test(menu.name);
}

function isPanCooked(menu: MenuItem): boolean {
  const text = dishText(menu);
  if (/오븐|에어프라이어|전자레인지|찜|티라미수|하이볼|샐러드|포케|요거트/.test(text)) return false;
  return /볶|전|구이|스테이크|함박|돈까스|제육|불고기|계란|토스트|팬/.test(text) || menu.category === 'easy_cook';
}

function ingredientListed(menu: MenuItem, staple: string): boolean {
  const compact = staple.replace(/\s+/g, '');
  return menu.ingredients.some((item) => item.name.replace(/\s+/g, '').includes(compact));
}

function pantryFaqTail(menu: MenuItem): string {
  const missing: string[] = [];
  if (!ingredientListed(menu, '소금')) missing.push('소금');
  if (!ingredientListed(menu, '다진 마늘') && !ingredientListed(menu, '다진마늘')) missing.push('다진 마늘');
  if (!ingredientListed(menu, '식용유')) missing.push('식용유');
  if (missing.length === 0) {
    return '집에 있는 기본 양념은 필요하면 더해도 돼요.';
  }
  if (missing.length === 1) {
    return `${missing[0]}${topic(missing[0])} 집에 있는 것을 필요하면 더해도 돼요.`;
  }
  const last = missing[missing.length - 1];
  const head = missing.slice(0, -1).join(', ');
  return `${head}, ${last}${topic(last)} 집에 있는 것을 필요하면 더해도 돼요.`;
}

function defaultTips(menu: MenuItem): string[] {
  const tips = [
    '재료는 조리 순서에 나온 순서대로 넣어 주세요.',
    '중간에 한 번 맛을 보고, 싱거우면 마지막에 간을 맞춰 주세요.',
  ];

  if (isSoupBroth(menu)) {
    tips.push('국물이 끓어오를 때 떠오르는 거품은 걷어 내면 국물이 깔끔해요.');
  } else if (/다이어트|저칼로리|식단/.test(menu.tags.join(' ')) || menu.category === 'diet') {
    tips.push('남은 기름은 키친타월로 살짝 걷어 내고, 소금은 불을 끄기 직전에만 더해 주세요.');
  } else if (isPanCooked(menu)) {
    tips.push('팬을 충분히 달군 뒤 재료를 올리면 겉면이 노릇하게 익어요.');
  } else {
    tips.push('양념은 조금씩 나눠 넣고, 중간에 한 번 맛을 보면서 맞춰 주세요.');
  }

  return tips;
}

function pairingFor(menu: MenuItem): string {
  if (isDessertOrDrink(menu)) {
    return '차나 커피와 함께 내면 잘 어울려요.';
  }

  if (menu.mealTime.includes('late_night')) {
    return '야식으로 먹을 때는 밥보다 채소나 절임을 곁들이면 부담이 덜해요.';
  }

  if (menu.mealTime.includes('breakfast')) {
    return '아침에는 따뜻한 밥이나 달걀 하나만 곁들여도 든든해요.';
  }

  if (isNoodle(menu)) {
    return '단무지나 간단한 절임을 곁들이면 잘 어울려요.';
  }

  if (isSoupStewOrRice(menu)) {
    return '따뜻한 밥과 김치나 간단한 절임을 곁들이면 잘 어울려요.';
  }

  const category = CATEGORY_LABEL[menu.category];
  if (category) {
    return `${category}${direction(category)} 낼 때는 따뜻한 밥과 간단한 절임이나 김치를 곁들이면 잘 어울려요.`;
  }

  return '';
}

export function buildRecipeGuide(menu: MenuItem): RecipeGuide {
  const main = menu.ingredients[0];
  const side = menu.ingredients[1];
  const ingredientLine = menu.ingredients.map((item) => `${item.name} ${item.amount}`).join(', ');
  const ingredientLineEn = menu.ingredients.map((item) => `${item.nameEn} ${item.amount}`).join(', ');
  const category = CATEGORY_LABEL[menu.category] || '집밥';
  const middleStepEn = menu.simpleRecipeEn[1] || menu.simpleRecipeEn[0] || '';
  const broadcast = menu.tvFeature
    ? [menu.tvFeature.showName, menu.tvFeature.broadcastDate].filter(Boolean).join(', ')
    : category;
  const dish = shortDishName(menu.name);
  const customTips = (menu.tips || []).map((tip) => tip.trim()).filter(Boolean);
  const serving = recipeServing(menu);

  return {
    tips: customTips.length > 0 ? customTips : defaultTips(menu),
    tipsEn: [
      `Dry ${main?.nameEn || 'the main ingredient'} (${main?.amount || ''}) before cutting so ${menu.nameEn} keeps its flavor.`,
      side
        ? `Add ${side.nameEn} (${side.amount}) after the pan is hot, not at the same time as ${main?.nameEn || 'the main ingredient'}.`
        : `Taste once around the middle of the ${menu.cookingTimeMinutes}-minute cook.`,
      `Keep the heat steady for a ${menu.difficulty} recipe and season at the end.`,
    ],
    pairing: pairingFor(menu),
    pairingEn: `Serve ${menu.nameEn} as a ${broadcast} plate. ${menu.mealTime.includes('late_night') ? 'Keep the side light for a late meal.' : 'Warm rice or a simple pickle fits well.'}`,
    faqs: [
      {
        q: `${dish}${topic(dish)} 얼마나 걸리나요?`,
        a: `재료 손질까지 약 ${menu.cookingTimeMinutes}분 걸려요. 난이도는 ${menu.difficulty}이고, ${serving.faqKo}`,
      },
      {
        q: `${dish}에 준비할 재료는 무엇인가요?`,
        a: `${ingredientLine}. ${pantryFaqTail(menu)}`,
      },
      {
        q: '간은 언제 맞추나요?',
        a: '조리 순서에 적힌 대로 중간에 간을 하고, 마지막에 한 번 맛을 본 뒤 싱거우면 소금이나 양념을 조금 더해 주세요.',
      },
    ],
    faqsEn: [
      {
        q: `How long does ${menu.nameEn} take?`,
        a: `About ${menu.cookingTimeMinutes} minutes including prep. The difficulty is ${menu.difficulty}. ${serving.faqEn}`,
      },
      {
        q: `What ingredients does ${menu.nameEn} need?`,
        a: ingredientLineEn,
      },
      {
        q: 'When should it be seasoned?',
        a: middleStepEn
          ? `Follow this middle step, then taste once: ${middleStepEn}`
          : 'Taste once near the end and adjust the salt then.',
      },
    ],
  };
}
