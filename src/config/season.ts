/**
 * Seasonal theme switch for the static site.
 *
 * 'winter' — December cozy winter / Christmas edition.
 * 'off'    — the year-round look (no snow, no seasonal hero, default colors).
 *
 * This value is read at build time. After changing it, run `npm run build`
 * (or restart `npm run dev`) so the exported pages pick it up.
 * Visual rules live only in `src/styles/season-winter.css`.
 * See SEASONAL_THEME.md.
 */
export const SEASONAL_THEME: 'winter' | 'off' = 'winter';

export const isWinterTheme = SEASONAL_THEME === 'winter';
