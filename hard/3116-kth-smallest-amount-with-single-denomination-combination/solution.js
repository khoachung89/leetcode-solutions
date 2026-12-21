/**
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
var findKthSmallest = function (coins, k) {
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  let hi = Math.min(...coins) * k; // at most 25 * 2e9, exact in a double
  const n = coins.length;
  const lcmOf = new Array(1 << n).fill(1);
  const ls = [];
  const signs = [];
  for (let mask = 1; mask < 1 << n; mask++) {
    const low = mask & -mask;
    const i = 31 - Math.clz32(low);
    const prev = lcmOf[mask ^ low];
    lcmOf[mask] = prev > hi ? hi + 1 : (prev / gcd(prev, coins[i])) * coins[i];
    if (lcmOf[mask] <= hi) {
      let bits = 0;
      for (let m = mask; m; m &= m - 1) bits++;
      ls.push(lcmOf[mask]);
      signs.push(bits % 2 ? 1 : -1);
    }
  }
  const count = (x) => {
    let c = 0;
    for (let t = 0; t < ls.length; t++) c += signs[t] * Math.floor(x / ls[t]);
    return c;
  };
  let lo = 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (count(mid) >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { findKthSmallest };
