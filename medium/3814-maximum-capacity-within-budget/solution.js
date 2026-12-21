/**
 * @param {number[]} costs
 * @param {number[]} capacity
 * @param {number} budget
 * @return {number}
 */
var maxCapacity = function (costs, capacity, budget) {
  const n = costs.length;
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((a, b) => costs[a] - costs[b] || capacity[a] - capacity[b]);
  const prefixBest = [];
  let best = 0;
  for (let i = 0; i < n; i++) {
    const c = costs[order[i]], cap = capacity[order[i]];
    if (c >= budget) break;
    best = Math.max(best, cap);
    // first index in [0, i) whose cost is >= budget - c
    let lo = 0, hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (costs[order[mid]] < budget - c) lo = mid + 1;
      else hi = mid;
    }
    if (lo > 0) best = Math.max(best, cap + prefixBest[lo - 1]);
    prefixBest.push(i > 0 ? Math.max(prefixBest[i - 1], cap) : cap);
  }
  return best;
};

module.exports = { maxCapacity };
