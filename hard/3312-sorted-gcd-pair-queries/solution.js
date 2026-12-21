/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var gcdValues = function (nums, queries) {
  let mx = 0;
  for (const x of nums) mx = Math.max(mx, x);
  const freq = new Array(mx + 1).fill(0);
  for (const x of nums) freq[x]++;
  // exact[g] = number of pairs whose gcd is exactly g
  const exact = new Array(mx + 1).fill(0);
  for (let g = mx; g >= 1; g--) {
    let c = 0;
    for (let m = g; m <= mx; m += g) c += freq[m]; // values divisible by g
    let pairs = (c * (c - 1)) / 2; // pairs whose gcd is a multiple of g
    for (let h = 2 * g; h <= mx; h += g) pairs -= exact[h];
    exact[g] = pairs;
  }
  // prefix[g] = number of pairs with gcd <= g
  const prefix = new Array(mx + 1).fill(0);
  for (let g = 1; g <= mx; g++) prefix[g] = prefix[g - 1] + exact[g];
  // The q-th (0-based) value is the smallest g with prefix[g] > q.
  return queries.map((q) => {
    let lo = 1, hi = mx;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (prefix[mid] > q) hi = mid; else lo = mid + 1;
    }
    return lo;
  });
};

module.exports = { gcdValues };
