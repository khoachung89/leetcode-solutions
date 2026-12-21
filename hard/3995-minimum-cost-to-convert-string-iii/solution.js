/**
 * @param {string} source
 * @param {string} target
 * @param {string[][]} rules
 * @param {number[]} costs
 * @return {number}
 */
var minCost = function (source, target, rules, costs) {
  const n = source.length;
  // Each position is either left alone (it must already match) or covered by exactly one
  // application, which sees the original characters and writes its replacement.
  const prepared = rules.map(([p, r], i) => [p, r, costs[i] + [...p].filter((c) => c === "*").length]);
  const dp = new Array(n + 1).fill(Infinity); // dp[i] = cheapest way to finish the first i positions
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] === Infinity) continue;
    if (source[i] === target[i] && dp[i] < dp[i + 1]) dp[i + 1] = dp[i];
    for (const [pattern, repl, cost] of prepared) {
      const len = pattern.length;
      if (i + len > n || dp[i] + cost >= dp[i + len]) continue;
      let ok = true;
      for (let j = 0; j < len; j++) {
        if (repl[j] !== target[i + j] || (pattern[j] !== "*" && pattern[j] !== source[i + j])) {
          ok = false;
          break;
        }
      }
      if (ok) dp[i + len] = dp[i] + cost;
    }
  }
  return dp[n] === Infinity ? -1 : dp[n];
};

module.exports = { minCost };
