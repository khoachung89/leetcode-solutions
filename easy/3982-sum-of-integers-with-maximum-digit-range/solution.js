/**
 * @param {number[]} nums
 * @return {number}
 */
var maxDigitRange = function (nums) {
  const digitRange = (x) => {
    let lo = 9, hi = 0;
    while (x > 0) {
      const d = x % 10;
      lo = Math.min(lo, d);
      hi = Math.max(hi, d);
      x = Math.floor(x / 10);
    }
    return hi - lo;
  };
  let best = -1, total = 0;
  for (const x of nums) {
    const r = digitRange(x);
    if (r > best) {
      best = r; // a new maximum restarts the sum
      total = x;
    } else if (r === best) total += x;
  }
  return total;
};

module.exports = { maxDigitRange };
