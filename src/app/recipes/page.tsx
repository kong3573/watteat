import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES, MENUS_DATA } from '@/data/menus';
import { PrivacyPageShell } from '../privacy/privacy-shell';

const TITLE = '전체 레시피';
const DESCRIPTION =
  '왓잇(watteat.shop)에 있는 집밥·방송 레시피를 분류별로 모아 둔 목록입니다. 모든 레시피 페이지로 바로 이동할 수 있습니다.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/recipes',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/recipes',
    siteName: '왓잇 (Watteat)',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '왓잇(Watteat) 전체 레시피',
        type: 'image/png',
      },
    ],
  },
};

export default function RecipesIndexPage() {
  const groups = CATEGORIES.filter((category) => category.id !== 'all').map((category) => ({
    category,
    items: MENUS_DATA.filter((menu) => menu.category === category.id),
  }));

  return (
    <PrivacyPageShell>
      <article className="bg-white rounded-3xl border border-gray-100 shadow-xl px-5 py-7 sm:px-8 sm:py-10 text-[15px] leading-7 text-gray-700">
        <header className="space-y-3 border-b border-gray-100 pb-6">
          <p className="text-xs font-bold tracking-wide text-amber-700">왓잇 (Watteat)</p>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">전체 레시피</h1>
          <p>
            지금 사이트에 있는 레시피 {MENUS_DATA.length}가지입니다. 이름을 누르면 재료와 조리 순서가 있는
            레시피 페이지로 이동합니다.
          </p>
          <p>
            <Link href="/" className="font-semibold text-red-700 underline underline-offset-2">
              홈으로 돌아가기
            </Link>
          </p>
        </header>

        <div className="mt-8 space-y-10">
          {groups.map(({ category, items }) =>
            items.length === 0 ? null : (
              <section key={category.id} className="space-y-3" aria-labelledby={`cat-${category.id}`}>
                <h2 id={`cat-${category.id}`} className="text-xl font-extrabold text-gray-900">
                  {category.icon} {category.name}
                  <span className="ml-2 text-sm font-bold text-gray-400">{items.length}</span>
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {items.map((menu) => (
                    <li key={menu.id}>
                      <Link
                        href={`/menu/${menu.id}`}
                        className="font-semibold text-red-700 underline underline-offset-2"
                      >
                        {menu.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )
          )}
        </div>
      </article>
    </PrivacyPageShell>
  );
}
