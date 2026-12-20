/**
 * @param {number[][]} costs
 * @return {number}
 */
var twoCitySchedCost = function (costs) {
  // Sort by how much cheaper city A is than city B (a - b ascending).
  const order = [...costs].sort((x, y) => x[0] - x[1] - (y[0] - y[1]));
  const n = costs.length / 2;
  let total = 0;
  // The first half goes to A, the second half to B.
  for (let i = 0; i < order.length; i++) total += i < n ? order[i][0] : order[i][1];
  return total;
};

module.exports = { twoCitySchedCost };
