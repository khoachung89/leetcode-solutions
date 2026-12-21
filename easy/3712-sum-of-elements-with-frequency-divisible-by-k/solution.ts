export function sumDivisibleByK(nums: number[], k: number): number {
  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  let sum = 0;
  // a value contributes every one of its copies when its count is a multiple of k
  for (const [v, c] of freq) if (c % k === 0) sum += v * c;
  return sum;
}
