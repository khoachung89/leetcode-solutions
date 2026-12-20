/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumSum = function (nums) {
  const best = new Map(); // digit sum -> largest value seen so far
  let ans = -1;
  for (const x of nums) {
    let s = 0;
    for (let y = x; y > 0; y = Math.floor(y / 10)) s += y % 10;
    const prev = best.get(s);
    if (prev !== undefined) {
      ans = Math.max(ans, prev + x);
      best.set(s, Math.max(prev, x));
    } else {
      best.set(s, x);
    }
  }
  return ans;
};

module.exports = { maximumSum };
