/**
 * Seasonal theme switch for the static site.
 *
 * 'newyear' — 신년·설날 edition (banner + light color accent).
 * 'winter'  — December cozy winter / Christmas edition.
 * 'off'     — the year-round look (no seasonal hero, default colors).
 *
 * This value is read at build time. After changing it, run `npm run build`
 * (or restart `npm run dev`) so the exported pages pick it up.
 * Visual rules live in `src/styles/season-newyear.css` and `src/styles/season-winter.css`.
 * See SEASONAL_THEME.md.
 */
export type SeasonalTheme = 'newyear' | 'winter' | 'off';

/** Change this string to swap the season. Kept as string so TypeScript does not freeze the literal. */
const seasonalTheme: string = 'newyear';
export const SEASONAL_THEME = seasonalTheme as SeasonalTheme;

export const isNewYearTheme = seasonalTheme === 'newyear';
export const isWinterTheme = seasonalTheme === 'winter';
export const isSeasonalTheme = seasonalTheme !== 'off';

export const seasonalHtmlClass = isNewYearTheme
  ? 'theme-newyear'
  : isWinterTheme
    ? 'theme-winter'
    : '';

/** Build-time calendar date. Static export bakes this into the HTML. */
export function siteCalendarDate(): Date {
  const raw = process.env.NEXT_PUBLIC_BUILD_TIME;
  if (raw) {
    const parsed = new Date(raw);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

export function siteCalendarYear(): number {
  return siteCalendarDate().getFullYear();
}
