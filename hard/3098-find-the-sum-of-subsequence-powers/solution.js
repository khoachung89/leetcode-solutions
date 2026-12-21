/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumOfPowers = function (nums, k) {
  const MOD = 1000000007n;
  const M = 1000000007;
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;

  // number of k-subsequences whose neighbouring gaps (in sorted order) are all >= d
  const atLeast = (d) => {
    // pre[j][p] = number of valid j-element chains ending at an index < p
    const pre = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0));
    let total = 0;
    let ptr = 0; // indexes < ptr satisfy a[i] - a[q] >= d
    for (let i = 0; i < n; i++) {
      while (ptr < i && a[i] - a[ptr] >= d) ptr++;
      for (let j = 1; j <= k; j++) {
        const ways = j === 1 ? 1 : pre[j - 1][ptr];
        pre[j][i + 1] = (pre[j][i] + ways) % M;
        if (j === k) total = (total + ways) % M;
      }
    }
    return total;
  };

  const set = new Set();
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) set.add(a[j] - a[i]);
  const diffs = [...set].sort((x, y) => x - y);
  let ans = 0n;
  let nxt = 0; // atLeast of the next larger gap
  for (let t = diffs.length - 1; t >= 0; t--) {
    const d = diffs[t];
    const cur = atLeast(d);
    // subsequences whose minimum gap is exactly d
    const exact = BigInt((cur - nxt + M) % M);
    ans = (ans + (BigInt(d) % MOD) * exact) % MOD;
    nxt = cur;
  }
  return Number(ans);
};

module.exports = { sumOfPowers };
