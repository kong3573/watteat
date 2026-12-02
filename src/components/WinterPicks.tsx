'use client';

import Link from 'next/link';
import { CountryMode, MenuItem } from '@/types/menu';
import { getAssetPath } from '@/lib/assets';

interface WinterPicksProps {
  countryMode: CountryMode;
  soups: MenuItem[];
  parties: MenuItem[];
  onBrowse: (themeId: 'soup_warm' | 'party_special') => void;
}

function PickCard({ item, countryMode, kicker }: { item: MenuItem; countryMode: CountryMode; kicker: string }) {
  const name = countryMode === 'KR' ? item.name : item.nameEn;
  return (
    <Link href={`/menu/${item.id}`} className="season-pick">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="season-pick__img" src={getAssetPath(item.imageUrl)} alt="" />
      <span className="season-pick__body">
        <span className="season-pick__kicker">{kicker}</span>
        <span className="season-pick__name">{name}</span>
        <span className="season-pick__meta">
          {countryMode === 'KR' ? `${item.cookingTimeMinutes}분` : `${item.cookingTimeMinutes} min`}
        </span>
      </span>
    </Link>
  );
}

export function WinterPicks({ countryMode, soups, parties, onBrowse }: WinterPicksProps) {
  const isKr = countryMode === 'KR';
  if (soups.length === 0 && parties.length === 0) return null;

  return (
    <section className="season-picks" aria-labelledby="winter-picks-heading">
      <div className="season-picks__head">
        <h2 id="winter-picks-heading" className="season-picks__title">
          {isKr ? '겨울에 끌리는 메뉴' : 'Winter table picks'}
        </h2>
        <p className="season-picks__lead">
          {isKr
            ? '이미 있는 메뉴 중에서, 따뜻한 국물과 홈파티에 올리기 좋은 요리만 골랐습니다.'
            : 'Warm soups and party-friendly plates already on the menu.'}
        </p>
      </div>

      <div className="season-picks__grid">
        {soups.length > 0 && (
          <div className="season-picks__group">
            <div className="season-picks__group-head">
              <h3>{isKr ? '따뜻한 국물' : 'Warm bowls'}</h3>
              <button type="button" onClick={() => onBrowse('soup_warm')}>
                {isKr ? '국물 전체' : 'All soups'}
              </button>
            </div>
            <div className="season-picks__list">
              {soups.map((item) => (
                <PickCard key={item.id} item={item} countryMode={countryMode} kicker={isKr ? '국물' : 'Soup'} />
              ))}
            </div>
          </div>
        )}

        {parties.length > 0 && (
          <div className="season-picks__group">
            <div className="season-picks__group-head">
              <h3>{isKr ? '크리스마스 홈파티' : 'Home party'}</h3>
              <button type="button" onClick={() => onBrowse('party_special')}>
                {isKr ? '파티 전체' : 'All party'}
              </button>
            </div>
            <div className="season-picks__list">
              {parties.map((item) => (
                <PickCard key={item.id} item={item} countryMode={countryMode} kicker={isKr ? '파티' : 'Party'} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
