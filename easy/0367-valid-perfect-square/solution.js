/**
 * @param {number} num
 * @return {boolean}
 */
var isPerfectSquare = function (num) {
  // sqrt(2^31 - 1) < 46341, so the root (if any) is at most 46340.
  let lo = 1;
  let hi = Math.min(num, 46340);
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const sq = mid * mid;
    if (sq === num) return true;
    if (sq < num) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
};

module.exports = { isPerfectSquare };
