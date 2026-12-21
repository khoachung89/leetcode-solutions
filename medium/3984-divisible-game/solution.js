/**
 * @param {number[]} nums
 * @return {number}
 */
var divisibleGame = function (nums) {
  const MOD = 1000000007;
  const n = nums.length;
  // neg[i] = -(nums[0] + ... + nums[i-1]): the score if Bob took every element.
  const neg = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) neg[i + 1] = neg[i] - nums[i];

  // For every k > 1 that divides some element, the indexes of its multiples (increasing).
  const positions = new Map();
  const add = (k, i) => {
    if (!positions.has(k)) positions.set(k, []);
    positions.get(k).push(i);
  };
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    for (let d = 1; d * d <= v; d++) {
      if (v % d !== 0) continue;
      if (d > 1) add(d, i);
      const e = v / d;
      if (e !== d && e > 1) add(e, i);
    }
  }

  // No k divides anything (all ones): Alice takes one element, k = 2.
  let best = -Math.min(...nums);
  let bestK = 2;
  const keys = [...positions.keys()].sort((x, y) => x - y);
  for (const k of keys) {
    // A best range starts and ends on a multiple of k (see solution.md).
    let taken = 0;
    let bestStart = -Infinity;
    let value = -Infinity;
    for (const p of positions.get(k)) {
      bestStart = Math.max(bestStart, -neg[p] - 2 * taken);
      taken += nums[p];
      value = Math.max(value, neg[p + 1] + 2 * taken + bestStart);
    }
    if (value > best) {
      best = value;
      bestK = k;
    }
  }
  // |best * bestK| <= 1e9 * 1e6 < 2^53, so the product is exact.
  return (((best * bestK) % MOD) + MOD) % MOD;
};

module.exports = { divisibleGame };
