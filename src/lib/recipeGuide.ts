import { MenuItem } from '@/types/menu';

export interface RecipeGuide {
  tips: string[];
  tipsEn: string[];
  pairing: string;
  pairingEn: string;
  faqs: { q: string; a: string }[];
  faqsEn: { q: string; a: string }[];
}

function jongseong(word: string): number {
  const last = [...word.trim()].pop() || '';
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

function andWith(word: string): string {
  return jongseong(word) > 0 ? '과' : '와';
}

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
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

export function buildRecipeGuide(menu: MenuItem): RecipeGuide {
  const main = menu.ingredients[0];
  const side = menu.ingredients[1];
  const ingredientLine = menu.ingredients.map((item) => `${item.name} ${item.amount}`).join(', ');
  const ingredientLineEn = menu.ingredients.map((item) => `${item.nameEn} ${item.amount}`).join(', ');
  const salt = hash(menu.id);
  const category = CATEGORY_LABEL[menu.category] || '집밥';
  const middleStep = menu.simpleRecipe[1] || menu.simpleRecipe[0] || '';
  const middleStepEn = menu.simpleRecipeEn[1] || menu.simpleRecipeEn[0] || '';
  const broadcast = menu.tvFeature
    ? `${menu.tvFeature.showName}, ${menu.tvFeature.broadcastDate}`
    : category;

  const prepTips = [
    `${main?.name || '주재료'}(${main?.amount || ''})의 물기를 먼저 닦습니다. ${menu.name}${topic(menu.name)} 표면이 젖어 있으면 향이 흐려집니다.`,
    `${menu.name}${topic(menu.name)} ${main?.name || '주재료'}(${main?.amount || ''})부터 계량한 다음 손질하면 간이 안정됩니다.`,
  ];
  const mainName = main?.name || '주재료';
  const isSoup = /찌개|탕|국(?!민)|전골|나베|라면|칼국수|육개장|떡국|죽/.test(menu.name);
  const sideTip = side
    ? isSoup
      ? `${side.name}(${side.amount})는 국물이 끓은 뒤에 넣습니다. ${mainName}${andWith(mainName)} 한꺼번에 올리지 마세요.`
      : `${side.name}(${side.amount})는 팬이 달궈진 뒤에 넣습니다. ${mainName}${andWith(mainName)} 한꺼번에 올리지 마세요.`
    : `양념은 한 번에 붓지 말고, ${menu.cookingTimeMinutes}분 일정의 중간에 한 번만 맛을 봅니다.`;
  const heatTip = /다이어트|저칼로리|식단/.test(menu.tags.join(' '))
    ? '기름은 키친타월로 걷어 담고, 소금은 불을 끄기 전에만 더합니다.'
      : isSoup
      ? '국물은 끓어오를 때 거품을 걷습니다. 소금은 마지막에 맞춥니다.'
      : `${menu.difficulty} 난이도에서는 팬을 먼저 달군 뒤 재료를 올려야 ${menu.cookingTimeMinutes}분 안에 겉면이 익습니다.`;

  const meal = menu.mealTime.includes('late_night')
    ? '야식으로 낼 때는 밥보다 채소나 절임을 곁들이면 부담이 적습니다.'
    : menu.mealTime.includes('breakfast')
      ? '아침에는 따뜻한 밥이나 계란을 조금만 곁들여도 충분합니다.'
      : `${category}${direction(category)} 낼 때는 따뜻한 밥과 간단한 절임이 잘 맞습니다.`;

  return {
    tips: [prepTips[salt % prepTips.length], sideTip, heatTip],
    tipsEn: [
      `Dry ${main?.nameEn || 'the main ingredient'} (${main?.amount || ''}) before cutting so ${menu.nameEn} keeps its flavor.`,
      side
        ? `Add ${side.nameEn} (${side.amount}) after the pan is hot, not at the same time as ${main?.nameEn || 'the main ingredient'}.`
        : `Taste once around the middle of the ${menu.cookingTimeMinutes}-minute cook.`,
      `Keep the heat steady for a ${menu.difficulty} recipe and season at the end.`,
    ],
    pairing: `${menu.name}${topic(menu.name)} ${broadcast} 기준의 상차림입니다. ${meal}`,
    pairingEn: `Serve ${menu.nameEn} as a ${broadcast} plate. ${menu.mealTime.includes('late_night') ? 'Keep the side light for a late meal.' : 'Warm rice or a simple pickle fits well.'}`,
    faqs: [
      {
        q: `${menu.name}${topic(menu.name)} 얼마나 걸리나요?`,
        a: `손질을 포함해 약 ${menu.cookingTimeMinutes}분입니다. 난이도는 ${menu.difficulty}이고, 적힌 재료는 2인분 기준으로 잡으면 됩니다.`,
      },
      {
        q: `${menu.name}에 준비할 재료는 무엇인가요?`,
        a: `${ingredientLine}. 소금, 다진 마늘, 식용유는 집에 있는 것을 더해도 됩니다.`,
      },
      {
        q: '간은 어느 시점에 맞추나요?',
        a: middleStep
          ? `중간 순서는 이렇게 갑니다. ${middleStep} 그다음 한 번만 맛을 보고 소금이나 양념을 더하세요.`
          : `불을 끄기 전에 한 번만 보고, ${main?.name || '주재료'}의 짠맛에 맞춰 더합니다.`,
      },
    ],
    faqsEn: [
      {
        q: `How long does ${menu.nameEn} take?`,
        a: `About ${menu.cookingTimeMinutes} minutes including prep. The difficulty is ${menu.difficulty}, and the listed amounts serve two.`,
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
