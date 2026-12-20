/**
 * @param {number} total
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
var waysToBuyPensPencils = function (total, cost1, cost2) {
  let ways = 0;
  // Fix the number of pens; the money left decides how many pencil counts fit (0 included).
  for (let left = total; left >= 0; left -= cost1) {
    ways += Math.floor(left / cost2) + 1;
  }
  return ways;
};

module.exports = { waysToBuyPensPencils };
