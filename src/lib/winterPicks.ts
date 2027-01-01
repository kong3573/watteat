import { MENUS_DATA, matchMenuItemTheme } from '@/data/menus';
import type { MenuItem } from '@/types/menu';

/** Existing menus that already match the soup / party theme filters. */
const SOUP_IDS = [
  'korean-0035-yukgaejang',
  'korean-0033-patkalguksu',
  'korean-0029-tteokmanduguksoup',
  'korean-0028-jeonjugukbapsoup',
  'korean-0025-dongjiredbeanjuk',
  'korean-0023-budaesausagestew',
  'korean-0001-beefbrisketdoenj',
  'korean-0021-maesaengioysterr',
  'asian-0001-richtonkotsuchas',
];

const PARTY_IDS = [
  'korean-0034-japchae',
  'korean-0031-millefeuillenabe',
  'korean-0027-winterporkmujjim',
  'western-0001-topbladesteakveg',
  'western-0003-garlicshrimpgamb',
  'western-0010-texassmokybbqpor',
];

function pickExisting(ids: string[], themeId: string): MenuItem[] {
  const byId = new Map(MENUS_DATA.map((item) => [item.id, item]));
  return ids
    .map((id) => byId.get(id))
    .filter((item): item is MenuItem => !!item && matchMenuItemTheme(item, themeId));
}

export function getWinterPicks(): { soups: MenuItem[]; parties: MenuItem[] } {
  return {
    soups: pickExisting(SOUP_IDS, 'soup_warm'),
    parties: pickExisting(PARTY_IDS, 'party_special'),
  };
}
