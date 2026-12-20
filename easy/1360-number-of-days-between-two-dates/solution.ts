const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function isLeap(y: number): boolean {
  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
}

// Days from 1971-01-01 to the given "YYYY-MM-DD".
function daysSince1971(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  let days = d - 1;
  for (let year = 1971; year < y; year++) days += isLeap(year) ? 366 : 365;
  for (let month = 1; month < m; month++) {
    days += MONTH_DAYS[month - 1];
    if (month === 2 && isLeap(y)) days++;
  }
  return days;
}

export function daysBetweenDates(date1: string, date2: string): number {
  return Math.abs(daysSince1971(date1) - daysSince1971(date2));
}
