const MOD = 1000000007n;

export function maxSum(nums: number[], k: number): number {
  const cnt: number[] = new Array(31).fill(0); // how many numbers have each bit set
  for (const x of nums) {
    for (let b = 0; b < 31; b++) if ((x >> b) & 1) cnt[b]++;
  }
  let total = 0n;
  for (let t = 0; t < k; t++) {
    let v = 0;
    for (let b = 0; b < 31; b++) {
      // build the largest number the bits still allow
      if (cnt[b] > 0) {
        cnt[b]--;
        v += 2 ** b;
      }
    }
    const big = BigInt(v); // v * v can exceed 2^53
    total = (total + big * big) % MOD;
  }
  return Number(total);
}
