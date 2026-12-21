export function maxAlternatingSum(nums: number[]): number {
  const sq = nums.map((x) => x * x).sort((a, b) => a - b);
  const minus = Math.floor(sq.length / 2); // odd positions get a minus sign
  let res = 0;
  for (let i = 0; i < sq.length; i++) res += i < minus ? -sq[i] : sq[i];
  return res;
}
