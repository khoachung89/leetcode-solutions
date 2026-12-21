/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var numberOfChild = function (n, k) {
  const period = 2 * (n - 1); // one trip to the end and back
  const r = k % period;
  return r < n ? r : period - r;
};

module.exports = { numberOfChild };
