const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function dayOfYear(date: string): number {
  const month = Number(date.slice(0, 2));
  let total = Number(date.slice(3));
  for (let m = 0; m < month - 1; m++) total += DAYS[m];
  return total;
}

export function countDaysTogether(arriveAlice: string, leaveAlice: string, arriveBob: string, leaveBob: string): number {
  const start = Math.max(dayOfYear(arriveAlice), dayOfYear(arriveBob));
  const stop = Math.min(dayOfYear(leaveAlice), dayOfYear(leaveBob));
  return Math.max(0, stop - start + 1);
}
