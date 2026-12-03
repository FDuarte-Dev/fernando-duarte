import type { YearMonth } from '../data/types';

const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' });

function parse(value: YearMonth): { year: number; month: number } {
  const [year = 0, month = 1] = value.split('-').map(Number);
  return { year, month };
}

/** `2022-06` → `Jun 2022` */
export function formatMonth(value: YearMonth): string {
  const { year, month } = parse(value);
  return monthYear.format(new Date(year, month - 1, 1));
}

/** `2022-06`, undefined → `Jun 2022 – Present` */
export function formatRange(start: YearMonth, end?: YearMonth): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`;

/** Approximate length of a period, e.g. `4 yrs 6 mos`. Open-ended periods run up to `now`. */
export function formatDuration(start: YearMonth, end?: YearMonth, now: Date = new Date()): string {
  const from = parse(start);
  const to = end ? parse(end) : { year: now.getFullYear(), month: now.getMonth() + 1 };
  const total = Math.max(1, (to.year - from.year) * 12 + (to.month - from.month));
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(plural(years, 'yr'));
  if (months > 0) parts.push(plural(months, 'mo'));
  return parts.join(' ');
}
