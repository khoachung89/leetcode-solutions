/**
 * @param {number} n
 * @return {number}
 */
var minOperations = function (n) {
  // Sum of distances from the mean n for the values below it: n^2 / 4, rounded down
  return Math.floor((n * n) / 4);
};

module.exports = { minOperations };
