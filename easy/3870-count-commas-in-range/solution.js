/**
 * @param {number} n
 * @return {number}
 */
var countCommas = function (n) {
  // every number >= 10^3 has a first comma, every number >= 10^6 a second one, ...
  let total = 0;
  for (let threshold = 1000; threshold <= n; threshold *= 1000) {
    total += n - threshold + 1;
  }
  return total;
};

module.exports = { countCommas };
