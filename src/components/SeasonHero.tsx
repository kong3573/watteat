'use client';

import { CountryMode } from '@/types/menu';

interface SeasonHeroProps {
  countryMode: CountryMode;
  onShowSoups: () => void;
  onShowParty: () => void;
}

function SnowflakeMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M12 3v18M5 7.5l14 9M19 7.5l-14 9"
      />
      <circle cx="12" cy="12" r="1.35" fill="currentColor" />
    </svg>
  );
}

export function SeasonHero({ countryMode, onShowSoups, onShowParty }: SeasonHeroProps) {
  const isKr = countryMode === 'KR';

  return (
    <section className="season-hero" aria-labelledby="season-hero-heading">
      <div className="season-hero__copy">
        <p className="season-hero__eyebrow">
          <SnowflakeMark className="season-hero__eyebrow-icon" />
          <span>{isKr ? '12월 시즌 에디션' : 'December edition'}</span>
        </p>
        <h1 id="season-hero-heading" className="season-hero__title">
          {isKr ? '따뜻한 겨울 집밥' : 'A warm winter table'}
        </h1>
        <p className="season-hero__lead">
          {isKr
            ? '크리스마스 홈파티 메뉴와 뜨끈한 국물을, 오늘 식탁에 올려 보세요.'
            : 'Christmas party plates and steaming bowls, ready for tonight.'}
        </p>
        <div className="season-hero__actions">
          <button type="button" className="season-hero__btn season-hero__btn--solid" onClick={onShowSoups}>
            {isKr ? '뜨끈한 국물' : 'Hearty soups'}
          </button>
          <button type="button" className="season-hero__btn season-hero__btn--ghost" onClick={onShowParty}>
            {isKr ? '홈파티 메뉴' : 'Party menu'}
          </button>
        </div>
      </div>
      <div className="season-hero__ornaments" aria-hidden="true">
        <SnowflakeMark className="season-hero__flake season-hero__flake--lg" />
        <SnowflakeMark className="season-hero__flake season-hero__flake--sm" />
      </div>
    </section>
  );
}
