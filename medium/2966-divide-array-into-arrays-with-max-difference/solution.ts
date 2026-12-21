export function divideArray(nums: number[], k: number): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const result: number[][] = [];
  for (let i = 0; i < sorted.length; i += 3) {
    // the tightest possible triple for sorted[i] is already too wide
    if (sorted[i + 2] - sorted[i] > k) return [];
    result.push(sorted.slice(i, i + 3));
  }
  return result;
}
