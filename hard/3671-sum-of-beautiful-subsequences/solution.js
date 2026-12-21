/**
 * @param {number[]} nums
 * @return {number}
 */
var totalBeauty = function (nums) {
  const MOD = 1000000007;
  let mx = 0;
  for (const v of nums) mx = Math.max(mx, v);
  // divisors of every distinct value
  const divs = new Map();
  for (const v of nums) {
    if (divs.has(v)) continue;
    const ds = [];
    for (let d = 1; d * d <= v; d++) {
      if (v % d === 0) {
        ds.push(d);
        if (d * d !== v) ds.push(v / d);
      }
    }
    divs.set(v, ds);
  }
  // seq[d] = values divisible by d, divided by d, in array order
  const seq = Array.from({ length: mx + 1 }, () => []);
  for (const v of nums) for (const d of divs.get(v)) seq[d].push(v / d);
  // cnt[d] = number of strictly increasing subsequences whose elements are all multiples of d
  const cnt = new Array(mx + 1).fill(0);
  for (let d = 1; d <= mx; d++) {
    const s = seq[d];
    if (s.length === 0) continue;
    const m = Math.floor(mx / d);
    const tree = new Array(m + 1).fill(0);
    let total = 0;
    for (const w of s) {
      let c = 1;
      for (let i = w - 1; i > 0; i -= i & -i) c = (c + tree[i]) % MOD;
      total = (total + c) % MOD;
      for (let i = w; i <= m; i += i & -i) tree[i] = (tree[i] + c) % MOD;
    }
    cnt[d] = total;
  }
  // exact[d] = subsequences whose GCD is exactly d (inclusion-exclusion from the top)
  const exact = new Array(mx + 1).fill(0);
  let ans = 0;
  for (let d = mx; d >= 1; d--) {
    let e = cnt[d];
    for (let k = 2 * d; k <= mx; k += d) e = (e - exact[k] + MOD) % MOD;
    exact[d] = e;
    ans = Number((BigInt(ans) + BigInt(d) * BigInt(e)) % BigInt(MOD));
  }
  return ans;
};

module.exports = { totalBeauty };
