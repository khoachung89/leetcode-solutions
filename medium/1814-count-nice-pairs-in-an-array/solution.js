/**
 * @param {number[]} nums
 * @return {number}
 */
var countNicePairs = function (nums) {
  const MOD = 1000000007;
  const rev = (x) => {
    let r = 0;
    while (x > 0) {
      r = r * 10 + (x % 10);
      x = Math.floor(x / 10);
    }
    return r;
  };
  const seen = new Map(); // x - rev(x) -> how many so far
  let ans = 0;
  for (const x of nums) {
    const key = x - rev(x);
    const c = seen.get(key) ?? 0;
    ans = (ans + c) % MOD;
    seen.set(key, c + 1);
  }
  return ans;
};

module.exports = { countNicePairs };
