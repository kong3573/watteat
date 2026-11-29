import { MetadataRoute } from 'next';
import { MENUS_DATA } from '@/data/menus';

export const dynamic = 'force-static';

function freshLastModified(): Date {
  const raw = process.env.NEXT_PUBLIC_BUILD_TIME;
  if (raw) {
    const parsed = new Date(raw);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://watteat.shop').replace(/\/$/, '');
  const lastModified = freshLastModified();

  const menuUrls = MENUS_DATA.map((menu) => {
    const freshBroadcast =
      menu.tvFeature?.broadcastDate?.startsWith('2026.11') || menu.tags.includes('#2026년11월');
    return {
      url: `${baseUrl}/menu/${menu.id}`,
      lastModified,
      changeFrequency: freshBroadcast ? ('daily' as const) : ('weekly' as const),
      priority: freshBroadcast ? 0.9 : menu.category === 'tv_show' ? 0.85 : 0.8,
    };
  });

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    ...menuUrls,
  ];
}
