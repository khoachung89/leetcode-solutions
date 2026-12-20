export function longestSquareStreak(nums: number[]): number {
  const present = new Set<number>(nums);
  let best = 0;
  for (const x of present) {
    let length = 0;
    let cur = x;
    while (present.has(cur)) {
      length++;
      cur = cur * cur;
    }
    best = Math.max(best, length);
  }
  return best >= 2 ? best : -1;
}
