/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var countRatioSubarrays = function (nums, a, b) {
  // x / y <= a / b with y > 0  <=>  b * x - a * y <= 0 (an all-even subarray gives b * x > 0,
  // so the y > 0 condition is automatic). Give an even element weight +b and an odd one -a;
  // a subarray is valid exactly when its weight sum is <= 0, i.e. P[j] <= P[i] for prefix
  // sums with i < j. Count those pairs with a Fenwick tree over the sorted prefix values.
  // Prefix sums stay within 10^14 in absolute value, so plain numbers are exact.
  const n = nums.length;
  const prefix = new Array(n + 1);
  prefix[0] = 0;
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (nums[i] % 2 === 0 ? b : -a);
  const sorted = [...new Set(prefix)].sort((x, y) => x - y);
  const rank = new Map();
  sorted.forEach((v, i) => rank.set(v, i));
  const m = sorted.length;
  const tree = new Array(m + 1).fill(0);
  let total = 0;
  let inserted = 0;
  for (const p of prefix) {
    const r = rank.get(p); // number of distinct values below p
    let less = 0;
    for (let k = r; k > 0; k -= k & -k) less += tree[k];
    total += inserted - less;
    for (let k = r + 1; k <= m; k += k & -k) tree[k]++;
    inserted++;
  }
  return total;
};

module.exports = { countRatioSubarrays };
