export function arrayPairSum(nums: number[]): number {
  // After sorting, pair neighbours: each pair's minimum is the item at an even index.
  const sorted = [...nums].sort((a, b) => a - b);
  let sum = 0;
  for (let i = 0; i < sorted.length; i += 2) sum += sorted[i];
  return sum;
}
