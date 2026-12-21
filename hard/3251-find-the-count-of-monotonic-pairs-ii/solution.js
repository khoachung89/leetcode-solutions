const MOD = 1_000_000_007;

// (a * b) % MOD without leaving the exact range of doubles.
function mulMod(a, b) {
  return ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
}

function powMod(base, exp) {
  let result = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) result = mulMod(result, base);
    base = mulMod(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var countOfPairs = function (nums) {
  const n = nums.length;
  // Forced rises of arr1 use up part of the room; m is the free room left.
  let m = nums[n - 1];
  for (let i = 1; i < n; i++) m -= Math.max(0, nums[i] - nums[i - 1]);
  if (m < 0) return 0;
  // Non-decreasing sequences of length n with values in [0, m]: C(m + n, n).
  let num = 1, den = 1;
  for (let k = 1; k <= n; k++) {
    num = mulMod(num, m + k);
    den = mulMod(den, k);
  }
  return mulMod(num, powMod(den, MOD - 2));
};

module.exports = { countOfPairs };
