/**
 * @param {number[]} x
 * @param {number[]} y
 * @return {number}
 */
var maxSumDistinctTriplet = function (x, y) {
  const best = new Map(); // x value -> largest y seen with it
  for (let i = 0; i < x.length; i++) {
    if (y[i] > (best.has(x[i]) ? best.get(x[i]) : -1)) best.set(x[i], y[i]);
  }
  if (best.size < 3) return -1;
  const top = [...best.values()].sort((a, b) => b - a);
  return top[0] + top[1] + top[2];
};

module.exports = { maxSumDistinctTriplet };
