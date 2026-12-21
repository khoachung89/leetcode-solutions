// All positive palindromes with 1..10 digits, split by parity and kept in increasing order.
// Ten digits are enough: 1000000001 (odd) and 2000000002 (even) lie above 10^9.
const PALS = (() => {
  const even = [], odd = [];
  for (let len = 1; len <= 10; len++) {
    const half = (len + 1) >> 1;
    for (let first = 10 ** (half - 1); first < 10 ** half; first++) {
      const s = String(first);
      const p = Number(s + s.split("").reverse().join("").slice(len % 2));
      (p % 2 === 1 ? odd : even).push(p);
    }
  }
  return [even, odd];
})();

/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let total = 0;
  for (const x of nums) {
    const pals = PALS[x % 2]; // +-2 keeps the parity
    let lo = 0, hi = pals.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pals[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    let best = pals[lo] - x;
    if (lo > 0) best = Math.min(best, x - pals[lo - 1]);
    total += best / 2;
  }
  return total;
};

module.exports = { minOperations };
