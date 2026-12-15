export function formatClock(
  date: Date,
  timeZone: string,
  city: string,
  country: string,
): {time: string; meridiem: string; place: string} | null {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date);
    const pick = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((part) => part.type === type)?.value ?? '';
    const hour = Number(pick('hour'));
    if (!Number.isFinite(hour)) return null;
    const meridiem = hour >= 12 ? 'pm' : 'am';
    return {
      time: `${pick('hour')}:${pick('minute')}:${pick('second')}`,
      meridiem,
      place: `${city}, ${country}`,
    };
  } catch {
    return null;
  }
}
