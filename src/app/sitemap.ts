import { MetadataRoute } from 'next';
import { MENUS_DATA } from '@/data/menus';
import { RECIPE_DATES } from '@/data/recipeDates';
import { getLatestBroadcastMenus, isLatestBroadcastMenu } from '@/lib/latestBroadcasts';

export const dynamic = 'force-static';

const HOME_UPDATED = '2027-01-02';
const RECIPES_INDEX_UPDATED = '2027-01-02';

function recipeLastModified(menuId: string): string {
  return RECIPE_DATES[menuId]?.modified ?? RECIPE_DATES[menuId]?.published ?? '2026-08-20';
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://watteat.shop').replace(/\/$/, '');
  const latestBroadcasts = getLatestBroadcastMenus(MENUS_DATA);

  const menuUrls = MENUS_DATA.map((menu) => {
    const freshBroadcast = isLatestBroadcastMenu(menu, latestBroadcasts);
    return {
      url: `${baseUrl}/menu/${menu.id}`,
      lastModified: recipeLastModified(menu.id),
      changeFrequency: freshBroadcast ? ('daily' as const) : ('weekly' as const),
      priority: freshBroadcast ? 0.9 : menu.category === 'tv_show' ? 0.85 : 0.8,
    };
  });

  return [
    {
      url: baseUrl,
      lastModified: HOME_UPDATED,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/recipes`,
      lastModified: RECIPES_INDEX_UPDATED,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: '2026-12-07',
      changeFrequency: 'yearly' as const,
      priority: 0.4,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: '2027-01-01',
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: '2027-01-01',
      changeFrequency: 'yearly' as const,
      priority: 0.4,
    },
    ...menuUrls,
  ];
}
