import { MetadataRoute } from 'next';
import { MENUS_DATA } from '@/data/menus';

export const dynamic = 'force-static';

/** 날짜만 적힌 공개일. Date 객체를 넘기면 lastmod가 ISO 시각으로 나가므로 문자열을 유지한다. */
const PUBLISHED_ON: Record<string, string> = {
  'korean-0021-maesaengioysterr': '2026-12-02',
  'korean-0022-spicypollackstew': '2026-12-02',
  'korean-0023-budaesausagestew': '2026-12-07',
  'korean-0024-crispyoysterjeon': '2026-12-07',
  'korean-0025-dongjiredbeanjuk': '2026-12-09',
  'korean-0026-quailbeefjangjor': '2026-12-09',
  'korean-0027-winterporkmujjim': '2026-12-11',
  'korean-0028-jeonjugukbapsoup': '2026-12-11',
  'korean-0029-tteokmanduguksoup': '2026-12-16',
  'korean-0030-mukeunjikimchijeon': '2026-12-16',
  'korean-0031-millefeuillenabe': '2026-12-18',
  'korean-0032-ttukbaegigyeranjim': '2026-12-18',
  'korean-0033-patkalguksu': '2026-12-23',
  'korean-0034-japchae': '2026-12-23',
  'korean-0035-yukgaejang': '2026-12-25',
  'korean-0036-dubujorim': '2026-12-25',
  'korean-0037-basictteokguk': '2027-01-01',
  'korean-0038-sagoltteokguk': '2027-01-01',
  'korean-0039-oystertteokguk': '2027-01-01',
  'korean-0040-maesaengitteokguk': '2027-01-01',
  'tv-108-cabbagedoenjangsoup': '2026-12-14',
  'tv-109-chaseungwoneggfriedrice': '2026-12-18',
  'tv-110-chaseungwonhamburg': '2026-12-18',
  'tv-111-chaseungwonkimchijjigae': '2026-12-25',
  'tv-112-chaseungwonkimchifriedrice': '2026-12-25',
  'tv-113-kimshinyoungpotatochippizza': '2026-11-20',
  'tv-114-kimshinyoungbomdongbibimnoodle': '2026-12-25',
  'tv-115-kimshinyoungbomdongjeon': '2026-12-25',
};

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
      menu.tvFeature?.broadcastDate?.startsWith('2026.11') ||
      menu.tvFeature?.broadcastDate?.startsWith('2026.12') ||
      menu.tags.includes('#2026년11월') ||
      menu.tags.includes('#2026년12월');
    return {
      url: `${baseUrl}/menu/${menu.id}`,
      lastModified: PUBLISHED_ON[menu.id] ?? lastModified,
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
