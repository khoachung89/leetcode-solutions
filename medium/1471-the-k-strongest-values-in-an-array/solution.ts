export function getStrongest(arr: number[], k: number): number[] {
  const sorted = [...arr].sort((a, b) => a - b);
  const m = sorted[Math.floor((sorted.length - 1) / 2)];
  // The strongest values sit at the two ends of the sorted array.
  let i = 0;
  let j = sorted.length - 1;
  const result: number[] = [];
  while (result.length < k) {
    // On a tie in distance, the larger value (right end) wins.
    if (m - sorted[i] > sorted[j] - m) result.push(sorted[i++]);
    else result.push(sorted[j--]);
  }
  return result;
}
