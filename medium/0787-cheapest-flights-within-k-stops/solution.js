/**
 * @param {number} n
 * @param {number[][]} flights
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
var findCheapestPrice = function (n, flights, src, dst, k) {
  let cost = new Array(n).fill(Infinity); // cheapest price using at most `round` flights
  cost[src] = 0;
  for (let round = 0; round <= k; round++) {
    // k stops = at most k + 1 flights
    const nxt = cost.slice(); // relax from the previous round only
    for (const [u, v, price] of flights) {
      if (cost[u] + price < nxt[v]) nxt[v] = cost[u] + price;
    }
    cost = nxt;
  }
  return cost[dst] === Infinity ? -1 : cost[dst];
};

module.exports = { findCheapestPrice };
