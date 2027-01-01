'use client';

import Link from 'next/link';
import { CATEGORIES, MENUS_DATA } from '@/data/menus';
import { CountryMode, MenuItem } from '@/types/menu';
import { getAssetPath } from '@/lib/assets';

interface HomeCategoryPreviewProps {
  countryMode: CountryMode;
  onOpenDetail: (menu: MenuItem) => void;
}

function PreviewCard({
  menu,
  countryMode,
  onOpenDetail,
}: {
  menu: MenuItem;
  countryMode: CountryMode;
  onOpenDetail: (menu: MenuItem) => void;
}) {
  const name = countryMode === 'KR' ? menu.name : menu.nameEn;
  return (
    <article className="home-preview-card">
      <button type="button" className="home-preview-card__hit" onClick={() => onOpenDetail(menu)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={getAssetPath(menu.imageUrl)} alt="" className="home-preview-card__img" />
        <span className="home-preview-card__name">{name}</span>
        <span className="home-preview-card__meta">
          {countryMode === 'KR' ? `${menu.cookingTimeMinutes}분` : `${menu.cookingTimeMinutes} min`}
        </span>
      </button>
      <Link href={`/menu/${menu.id}`} className="home-preview-card__link">
        {countryMode === 'KR' ? '레시피 보기' : 'View recipe'}
      </Link>
    </article>
  );
}

export function HomeCategoryPreview({ countryMode, onOpenDetail }: HomeCategoryPreviewProps) {
  const groups = CATEGORIES.filter((category) => category.id !== 'all').map((category) => ({
    category,
    items: MENUS_DATA.filter((menu) => menu.category === category.id),
  }));

  return (
    <div className="home-preview space-y-7 mb-4">
      {groups.map(({ category, items }) => {
        if (items.length === 0) return null;
        const mobileItems = items.slice(0, 4);
        const desktopItems = items.slice(0, 6);
        const title = countryMode === 'KR' ? category.name : category.nameEn;
        return (
          <section key={category.id} className="home-preview__section" aria-labelledby={`home-cat-${category.id}`}>
            <div className="home-preview__head">
              <h2 id={`home-cat-${category.id}`} className="home-preview__title">
                <span aria-hidden="true">{category.icon}</span> {title}
                <span className="home-preview__count">{items.length}</span>
              </h2>
              <Link href={`/recipes#cat-${category.id}`} className="home-preview__more">
                {countryMode === 'KR' ? '전체 보기' : 'See all'}
              </Link>
            </div>

            <div className="home-preview__swipe sm:hidden">
              {mobileItems.map((menu) => (
                <PreviewCard key={menu.id} menu={menu} countryMode={countryMode} onOpenDetail={onOpenDetail} />
              ))}
            </div>

            <div className="home-preview__grid hidden sm:grid">
              {desktopItems.map((menu) => (
                <PreviewCard key={`desk-${menu.id}`} menu={menu} countryMode={countryMode} onOpenDetail={onOpenDetail} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
