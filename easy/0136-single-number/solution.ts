export function singleNumber(nums: number[]): number {
  let result = 0;
  for (const x of nums) result ^= x; // pairs cancel out: a ^ a = 0
  return result;
}
