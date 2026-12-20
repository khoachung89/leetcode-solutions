/**
 * @param {number[]} values
 * @return {number}
 */
var maxScoreSightseeingPair = function (values) {
  let bestLeft = values[0]; // max of values[i] + i over i < j
  let best = 0;
  for (let j = 1; j < values.length; j++) {
    best = Math.max(best, bestLeft + values[j] - j);
    bestLeft = Math.max(bestLeft, values[j] + j);
  }
  return best;
};

module.exports = { maxScoreSightseeingPair };
