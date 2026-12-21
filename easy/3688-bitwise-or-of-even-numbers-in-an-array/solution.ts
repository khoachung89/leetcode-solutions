export function evenNumberBitwiseORs(nums: number[]): number {
  let result = 0;
  for (const x of nums) {
    if (x % 2 === 0) result |= x;
  }
  return result;
}
