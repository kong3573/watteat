# 시즌 테마 끄기

겨울·크리스마스 에디션은 플래그 하나와 CSS 파일 하나로 켜고 끕니다.

1. `src/config/season.ts`의 `SEASONAL_THEME`를 `'off'`로 바꿉니다.
2. `npm run dev`를 다시 띄우거나 `npm run build`로 정적 파일을 다시 만듭니다.

`'off'`이면 다음이 모두 빠집니다.

- `html`의 `theme-winter` 클래스
- 색 토큰 덮어쓰기, 헤더 띠, 푸터 솔잎색, 눈 내림
- 홈의 시즌 히어로와 겨울 메뉴 모음

장식와 색은 `src/styles/season-winter.css`에만 있습니다. 이 파일의 규칙은 `html.theme-winter` 안에서만 적용됩니다. 다른 시즌으로 바꿀 때는 그 파일의 색만 고치거나, 플래그 값을 늘려 다른 CSS 파일을 같은 방식으로 연결하면 됩니다.

레시피 사진, 검색·필터, 쿠팡 `lptag`/`subid`, 아마존 링크, SEO 메타데이터, JSON-LD, 사이트맵, canonical URL은 이 테마와 별개입니다.
