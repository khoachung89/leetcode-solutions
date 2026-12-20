/**
 * @param {number[]} position
 * @return {number}
 */
var minCostToMoveChips = function (position) {
  let odd = 0;
  for (const p of position) odd += p & 1;
  return Math.min(odd, position.length - odd);
};

module.exports = { minCostToMoveChips };
