export function findTheDistanceValue(arr1: number[], arr2: number[], d: number): number {
  const sorted = [...arr2].sort((a, b) => a - b);
  const lowerBound = (target: number): number => {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let count = 0;
  for (const x of arr1) {
    // First value of arr2 that is >= x - d; x is too close if it is also <= x + d.
    const i = lowerBound(x - d);
    if (i === sorted.length || sorted[i] > x + d) count++;
  }
  return count;
}
