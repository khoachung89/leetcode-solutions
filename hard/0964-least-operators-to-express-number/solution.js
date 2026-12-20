/**
 * @param {number} x
 * @param {number} target
 * @return {number}
 */
var leastOpsExpressTarget = function (x, target) {
  // Write target in base x and decide digit by digit from the lowest.
  // One copy of x^k costs k operators (x/x for k = 0 costs 2), counting its leading sign.
  // pos: cost of building the lower part exactly;
  // neg: cost of building (x^k - lower part), i.e. we overshoot and carry 1 upwards.
  let pos = 0;
  let neg = 0;
  let k = 0;
  while (target > 0) {
    const digit = target % x;
    target = Math.floor(target / x);
    if (k === 0) {
      pos = digit * 2;
      neg = (x - digit) * 2;
    } else {
      const p = Math.min(digit * k + pos, (digit + 1) * k + neg);
      const q = Math.min((x - digit) * k + pos, (x - digit - 1) * k + neg);
      pos = p;
      neg = q;
    }
    k++;
  }
  // Either stop, or pay one more x^k to absorb the carry. Drop the first sign.
  return Math.min(pos, k + neg) - 1;
};

module.exports = { leastOpsExpressTarget };
