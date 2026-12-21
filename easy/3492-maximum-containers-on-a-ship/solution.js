/**
 * @param {number} n
 * @param {number} w
 * @param {number} maxWeight
 * @return {number}
 */
var maxContainers = function (n, w, maxWeight) {
  // limited both by the number of cells and by the weight capacity
  return Math.min(n * n, Math.floor(maxWeight / w));
};

module.exports = { maxContainers };
