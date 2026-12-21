/**
 * @param {number} n
 * @param {number[]} present
 * @param {number[]} future
 * @param {number[][]} hierarchy
 * @param {number} budget
 * @return {number}
 */
var maxProfit = function (n, present, future, hierarchy, budget) {
  const children = Array.from({ length: n }, () => []);
  for (const [u, v] of hierarchy) children[u - 1].push(v - 1);

  // Knapsack merge of two "best profit with spending at most c" tables.
  const merge = (a, b) => {
    const res = new Array(budget + 1).fill(0);
    for (let c = 0; c <= budget; c++) {
      let best = 0;
      for (let x = 0; x <= c; x++) best = Math.max(best, a[x] + b[c - x]);
      res[c] = best;
    }
    return res;
  };

  // Post-order without recursion.
  const order = [], stack = [0];
  while (stack.length) {
    const u = stack.pop();
    order.push(u);
    for (const v of children[u]) stack.push(v);
  }
  // dp[u][p][c]: best profit in u's subtree with spending at most c,
  // where p = 1 means u's boss bought (u pays half).
  const dp = new Array(n);
  for (let idx = order.length - 1; idx >= 0; idx--) {
    const u = order[idx];
    let ifSkip = new Array(budget + 1).fill(0); // children see a boss that did not buy
    let ifBuy = new Array(budget + 1).fill(0);  // children see a boss that bought
    for (const v of children[u]) {
      ifSkip = merge(ifSkip, dp[v][0]);
      ifBuy = merge(ifBuy, dp[v][1]);
    }
    const tables = [];
    for (const p of [0, 1]) {
      const cost = p ? Math.floor(present[u] / 2) : present[u];
      const gain = future[u] - cost;
      const t = ifSkip.slice();
      for (let c = cost; c <= budget; c++) t[c] = Math.max(t[c], ifBuy[c - cost] + gain);
      tables.push(t);
    }
    dp[u] = tables;
  }
  return dp[0][0][budget];
};

module.exports = { maxProfit };
