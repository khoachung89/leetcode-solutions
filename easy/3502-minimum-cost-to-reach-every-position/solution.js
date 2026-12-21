/**
 * @param {number[]} cost
 * @return {number[]}
 */
var minCosts = function (cost) {
  // reaching position i means paying someone at or before i; the cheapest one wins
  const answer = [];
  let best = cost[0];
  for (const c of cost) {
    best = Math.min(best, c);
    answer.push(best);
  }
  return answer;
};

module.exports = { minCosts };
