export function answerQueries(nums: number[], queries: number[]): number[] {
  const sorted = [...nums].sort((a, b) => a - b);
  const prefix: number[] = [];
  let total = 0;
  for (const x of sorted) {
    total += x;
    prefix.push(total);
  }
  // count of prefix sums <= q (upper bound)
  const upperBound = (q: number): number => {
    let lo = 0, hi = prefix.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (prefix[mid] <= q) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  return queries.map(upperBound);
}
