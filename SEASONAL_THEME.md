# 시즌 테마 바꾸기

시즌 에디션은 `src/config/season.ts`의 플래그 하나로 바꿉니다.

1. `SEASONAL_THEME` 값을 바꿉니다.
   - `'newyear'` — 신년·설날 배너와 색 포인트
   - `'winter'` — 예전에 쓰던 12월·크리스마스 에디션
   - `'off'` — 시즌 장식 없는 기본 화면
2. `npm run dev`를 다시 띄우거나 `npm run build`로 정적 파일을 다시 만듭니다.

## 신년 테마에서 빠지는 것

`'newyear'`이면 눈 내림, 크리스마스 히어로, 겨울 메뉴 모음은 나오지 않습니다. 홈에는 새해 밥상 배너와 가벼운 색만 남습니다.

## 크리스마스 테마로 되돌리기

`SEASONAL_THEME`를 `'winter'`로 되돌리면 됩니다. 겨울 화면의 구성 요소는 그대로 남아 있습니다.

- `src/styles/season-winter.css`
- `src/components/Snowfall.tsx`
- `src/components/WinterPicks.tsx`
- `src/lib/winterPicks.ts`
- `src/components/SeasonHero.tsx`의 겨울 히어로

## 설날 이후 봄 테마로 바꾸기

배너 문구와 연결 레시피는 `SeasonHero.tsx`의 신년 히어로에 모여 있습니다. 봄으로 바꿀 때는 그 문구와 `season-newyear.css`의 색만 고치거나, 플래그 값을 하나 더 만들어 같은 방식으로 CSS를 연결하면 됩니다.

레시피 사진, 검색·필터, 쿠팡 `lptag`/`subid`, 아마존 링크, SEO 메타데이터, JSON-LD, 사이트맵, canonical URL은 이 테마와 별개입니다.
