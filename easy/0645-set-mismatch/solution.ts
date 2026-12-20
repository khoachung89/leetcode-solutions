export function findErrorNums(nums: number[]): number[] {
  const n = nums.length;
  const count: number[] = new Array(n + 1).fill(0); // count[v] = how many times v appears
  for (const v of nums) count[v]++;
  let dup = 0;
  let missing = 0;
  for (let v = 1; v <= n; v++) {
    if (count[v] === 2) dup = v;
    else if (count[v] === 0) missing = v;
  }
  return [dup, missing];
}
