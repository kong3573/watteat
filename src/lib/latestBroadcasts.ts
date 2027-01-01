import type { MenuItem } from '@/types/menu';

/** Parse `YYYY.MM.DD` broadcast dates into a comparable `YYYY-MM-DD` string. */
export function parseBroadcastDate(raw: string | undefined): string | null {
  if (!raw) return null;
  const match = raw.trim().match(/^(\d{4})\.(\d{1,2})\.(\d{1,2})$/);
  if (!match) return null;
  const [, year, month, day] = match;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

function monthKey(isoDate: string): string {
  return isoDate.slice(0, 7);
}

function previousMonthKey(isoDate: string): string {
  const [year, month] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 2, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

/**
 * Latest TV recipes, chosen from broadcast dates in the data.
 * Keeps the newest broadcast month and the month before it, so the list
 * moves forward when new shows are added without hard-coding a year.
 */
export function getLatestBroadcastMenus(menus: MenuItem[]): MenuItem[] {
  const dated = menus
    .map((item) => ({ item, date: parseBroadcastDate(item.tvFeature?.broadcastDate) }))
    .filter((row): row is { item: MenuItem; date: string } => !!row.date);

  if (dated.length === 0) return [];

  const latest = dated.reduce((max, row) => (row.date > max ? row.date : max), dated[0].date);
  const keep = new Set([monthKey(latest), previousMonthKey(latest)]);

  return dated
    .filter((row) => keep.has(monthKey(row.date)))
    .sort((a, b) => b.date.localeCompare(a.date) || a.item.id.localeCompare(b.item.id))
    .map((row) => row.item);
}

export function isLatestBroadcastMenu(menu: MenuItem, latest: MenuItem[]): boolean {
  return latest.some((item) => item.id === menu.id);
}

function formatKoreanDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${year}년 ${month}월 ${day}일`;
}

/** Homepage lead for the latest-broadcast block, built from the recipes themselves. */
export function latestBroadcastLead(items: MenuItem[]): string {
  if (items.length === 0) return '';
  const dates = items
    .map((item) => parseBroadcastDate(item.tvFeature?.broadcastDate))
    .filter((date): date is string => !!date)
    .sort();
  const newest = dates[dates.length - 1];
  const oldest = dates[0];
  const shows = [...new Set(items.map((item) => item.tvFeature?.showName).filter(Boolean))];
  const showText = shows.slice(0, 4).join(', ');
  if (oldest === newest) {
    return `${formatKoreanDate(newest)} ${showText}에서 소개된 메뉴입니다.`;
  }
  return `${formatKoreanDate(oldest)}부터 ${formatKoreanDate(newest)}까지 ${showText} 등에서 소개된 메뉴입니다.`;
}
