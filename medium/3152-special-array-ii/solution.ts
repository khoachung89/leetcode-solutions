export function isArraySpecial(nums: number[], queries: number[][]): boolean[] {
  const bad: number[] = new Array(nums.length).fill(0);
  for (let i = 1; i < nums.length; i++) {
    bad[i] = bad[i - 1] + (((nums[i] ^ nums[i - 1]) & 1) === 0 ? 1 : 0);
  }
  return queries.map(([l, r]) => bad[r] === bad[l]);
}
