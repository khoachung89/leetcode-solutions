/**
 * @param {number} neededApples
 * @return {number}
 */
var minimumPerimeter = function (neededApples) {
  // a square with corners (+-k, +-k) holds 2k(k+1)(2k+1) apples
  // (at most 4e15 for k <= 1e5, still exact in a double)
  let lo = 1;
  let hi = 100000;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (2 * mid * (mid + 1) * (2 * mid + 1) >= neededApples) hi = mid;
    else lo = mid + 1;
  }
  return 8 * lo;
};

module.exports = { minimumPerimeter };
