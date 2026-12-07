export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function monthGrid(year: number, month: number) {
  return {
    offset: new Date(year, month, 1).getDay(),
    count: new Date(year, month + 1, 0).getDate(),
  };
}

export function isoDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export type CalendarMonth = {
  year: number;
  month: number;
};

export function monthSpan(dates: string[]): CalendarMonth[] {
  const stamps = dates
    .map((date) => {
      const year = Number(date.slice(0, 4));
      const month = Number(date.slice(5, 7)) - 1;
      if (!Number.isFinite(year) || month < 0 || month > 11) return null;
      return year * 12 + month;
    })
    .filter((stamp): stamp is number => stamp !== null);

  if (stamps.length === 0) {
    const now = new Date();
    return [{year: now.getFullYear(), month: now.getMonth()}];
  }

  const newest = Math.max(...stamps);
  const oldest = Math.min(...stamps);
  const months: CalendarMonth[] = [];
  for (let stamp = newest; stamp >= oldest; stamp -= 1) {
    months.push({year: Math.floor(stamp / 12), month: stamp % 12});
  }
  return months;
}

export function yearsFrom(dates: string[]) {
  const years = dates.map((date) => Number(date.slice(0, 4))).filter((year) => Number.isFinite(year));
  if (years.length === 0) return [new Date().getFullYear()];
  const min = Math.min(...years);
  const max = Math.max(...years);
  return Array.from({length: max - min + 1}, (_, index) => min + index);
}
