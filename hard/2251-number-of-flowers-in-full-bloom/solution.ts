export function fullBloomFlowers(flowers: number[][], people: number[]): number[] {
  const starts = flowers.map((f) => f[0]).sort((a, b) => a - b);
  const ends = flowers.map((f) => f[1]).sort((a, b) => a - b);
  // first index whose value is > t (strict) or >= t (not strict)
  const bound = (arr: number[], t: number, strict: boolean): number => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (strict ? arr[mid] <= t : arr[mid] < t) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  // blooming at t = (flowers started at or before t) - (flowers ended strictly before t)
  return people.map((t) => bound(starts, t, true) - bound(ends, t, false));
}
