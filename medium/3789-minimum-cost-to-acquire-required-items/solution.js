/**
 * @param {number} cost1
 * @param {number} cost2
 * @param {number} costBoth
 * @param {number} need1
 * @param {number} need2
 * @return {number}
 */
var minimumCost = function (cost1, cost2, costBoth, need1, need2) {
  // k combined items, the rest bought separately
  const cost = (k) =>
    k * costBoth + Math.max(0, need1 - k) * cost1 + Math.max(0, need2 - k) * cost2;
  // the cost is piecewise linear in k, so a minimum sits at an end or a bend
  return Math.min(cost(0), cost(Math.min(need1, need2)), cost(Math.max(need1, need2)));
};

module.exports = { minimumCost };
