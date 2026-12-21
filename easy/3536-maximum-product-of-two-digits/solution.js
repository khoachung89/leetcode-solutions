/**
 * @param {number} n
 * @return {number}
 */
var maxProduct = function (n) {
  let best = 0, second = 0; // two largest digits seen so far
  while (n > 0) {
    const d = n % 10;
    n = Math.floor(n / 10);
    if (d >= best) {
      second = best;
      best = d;
    } else if (d > second) {
      second = d;
    }
  }
  return best * second;
};

module.exports = { maxProduct };
