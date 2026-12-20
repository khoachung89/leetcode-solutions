/**
 * @param {number} n
 * @return {number}
 */
var getMoneyAmount = function (n) {
  // cost[lo][hi]: money that guarantees a win when the number is in lo..hi.
  const cost = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0));
  for (let length = 2; length <= n; length++) {
    for (let lo = 1; lo + length - 1 <= n; lo++) {
      const hi = lo + length - 1;
      let best = Infinity;
      for (let guess = lo; guess <= hi; guess++) {
        // We pay `guess`, then the adversary sends us to the worse side.
        const worst = guess + Math.max(cost[lo][guess - 1], cost[guess + 1][hi]);
        if (worst < best) best = worst;
      }
      cost[lo][hi] = best;
    }
  }
  return cost[1][n];
};

module.exports = { getMoneyAmount };
