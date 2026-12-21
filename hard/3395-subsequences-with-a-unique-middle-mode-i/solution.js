/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequencesWithMiddleMode = function (nums) {
  const MOD = 1_000_000_007;
  const n = nums.length;
  const c2 = (x) => (x * (x - 1)) / 2;
  const comb = (x, r) => (r === 0 ? 1 : r === 1 ? x : c2(x));
  const left = new Map(), right = new Map();
  for (const x of nums) right.set(x, (right.get(x) || 0) + 1);
  const get = (m, x) => m.get(x) || 0;

  let ans = 0;
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    right.set(v, right.get(v) - 1);
    const L = i, R = n - 1 - i;
    const lv = get(left, v), rv = get(right, v);
    let part = 0;
    // v appears at least 3 times in total: always the unique mode
    for (let a = 0; a <= 2; a++)
      for (let b = 0; b <= 2; b++)
        if (a + b >= 2) part += comb(lv, a) * comb(L - lv, 2 - a) * comb(rv, b) * comb(R - rv, 2 - b);
    // v appears exactly twice: the other three picks must all have different values
    const ml = L - lv, mr = R - rv; // non-v elements on each side
    let pairsLeft = c2(ml), pairsRight = c2(mr);
    for (const [u, c] of left) if (u !== v) pairsLeft -= c2(c);
    for (const [u, c] of right) if (u !== v) pairsRight -= c2(c);
    if (lv) {
      // one v and one x on the left, two distinct non-v values on the right, none equal to x
      let s = ml * pairsRight;
      for (const [u, p] of left) {
        if (u !== v && p) {
          const q = get(right, u);
          s -= p * q * (mr - q);
        }
      }
      part += lv * s;
    }
    if (rv) {
      let s = mr * pairsLeft;
      for (const [u, q] of right) {
        if (u !== v && q) {
          const p = get(left, u);
          s -= q * p * (ml - p);
        }
      }
      part += rv * s;
    }
    ans = (ans + (part % MOD)) % MOD;
    left.set(v, lv + 1);
  }
  return ans;
};

module.exports = { subsequencesWithMiddleMode };
