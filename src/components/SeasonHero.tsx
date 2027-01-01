'use client';

import Link from 'next/link';
import { CountryMode } from '@/types/menu';
import { isNewYearTheme, isWinterTheme, siteCalendarYear } from '@/config/season';
import { MagpieMark } from '@/components/season/MagpieMark';
import { NewYearTable } from '@/components/season/NewYearTable';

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

function WinterHero({ countryMode, onShowSoups, onShowParty }: SeasonHeroProps) {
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

function NewYearHero({ countryMode }: { countryMode: CountryMode }) {
  const isKr = countryMode === 'KR';
  const year = siteCalendarYear();

  return (
    <section className="season-hero" aria-labelledby="season-hero-heading">
      <div className="season-hero__copy">
        <p className="season-hero__eyebrow">
          <MagpieMark className="season-hero__eyebrow-icon" />
          <span>{isKr ? `${year}년 신년 · 설날 밥상` : `${year} New Year table`}</span>
        </p>
        <h1 id="season-hero-heading" className="season-hero__title">
          {isKr ? '새해 첫 밥상, 떡국부터' : 'Start the year with tteokguk'}
        </h1>
        <p className="season-hero__lead">
          {isKr
            ? '떡국과 전, 나물처럼 설 상차림에 올리기 좋은 집밥 레시피를 골랐습니다.'
            : 'Rice-cake soup, jeon, and namul for a simple New Year table.'}
        </p>
        <div className="season-hero__actions">
          <Link className="season-hero__btn season-hero__btn--solid" href="/menu/korean-0037-basictteokguk">
            {isKr ? '기본 떡국' : 'Classic tteokguk'}
          </Link>
          <Link className="season-hero__btn season-hero__btn--ghost" href="/menu/korean-0038-sagoltteokguk">
            {isKr ? '사골떡국' : 'Bone-broth tteokguk'}
          </Link>
          <Link className="season-hero__btn season-hero__btn--ghost" href="/menu/korean-0030-mukeunjikimchijeon">
            {isKr ? '김치전' : 'Kimchi jeon'}
          </Link>
          <Link className="season-hero__btn season-hero__btn--ghost" href="/menu/korean-0034-japchae">
            {isKr ? '잡채' : 'Japchae'}
          </Link>
        </div>
      </div>
      <div className="season-hero__art">
        <NewYearTable className="season-hero__table" />
        <MagpieMark className="season-hero__magpie" title={isKr ? '까치' : 'Magpie'} />
      </div>
    </section>
  );
}

export function SeasonHero(props: SeasonHeroProps) {
  if (isNewYearTheme) return <NewYearHero countryMode={props.countryMode} />;
  if (isWinterTheme) return <WinterHero {...props} />;
  return null;
}
