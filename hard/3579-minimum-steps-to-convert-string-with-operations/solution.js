/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minOperations = function (word1, word2) {
  const n = word1.length;
  const fixCost = (a, b) => {
    // replace costs 1 per wrong position; one swap repairs a pair (x->y, y->x)
    const cnt = new Map();
    let wrong = 0, swaps = 0;
    for (let i = 0; i < a.length; i++) {
      const x = a[i], y = b[i];
      if (x === y) continue;
      wrong++;
      const back = y + x;
      if ((cnt.get(back) || 0) > 0) {
        cnt.set(back, cnt.get(back) - 1);
        swaps++;
      } else {
        cnt.set(x + y, (cnt.get(x + y) || 0) + 1);
      }
    }
    return wrong - swaps;
  };
  const dp = new Array(n + 1).fill(Infinity); // dp[i] = cheapest way to fix word1[0..i-1]
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      const a = word1.slice(j, i), b = word2.slice(j, i);
      const rev = a.split("").reverse().join("");
      const cost = Math.min(fixCost(a, b), 1 + fixCost(rev, b));
      if (dp[j] + cost < dp[i]) dp[i] = dp[j] + cost;
    }
  }
  return dp[n];
};

module.exports = { minOperations };
