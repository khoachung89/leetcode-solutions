export function getSneakyNumbers(nums: number[]): number[] {
  const seen = new Uint8Array(nums.length); // values are in 0..n-3
  const result: number[] = [];
  for (const x of nums) {
    if (seen[x]) result.push(x);
    seen[x] = 1;
  }
  return result;
}
