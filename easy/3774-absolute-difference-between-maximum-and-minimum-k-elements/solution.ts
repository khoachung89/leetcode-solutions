export function absDifference(nums: number[], k: number): number {
  const a = [...nums].sort((x, y) => x - y);
  let small = 0;
  let large = 0;
  for (let i = 0; i < k; i++) {
    small += a[i];
    large += a[a.length - 1 - i];
  }
  return Math.abs(large - small);
}
