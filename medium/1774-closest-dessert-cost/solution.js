/**
 * @param {number[]} baseCosts
 * @param {number[]} toppingCosts
 * @param {number} target
 * @return {number}
 */
var closestCost = function (baseCosts, toppingCosts, target) {
  let best = baseCosts[0];
  const better = (c, b) => {
    const dc = Math.abs(c - target), db = Math.abs(b - target);
    return dc < db || (dc === db && c < b);
  };
  const dfs = (i, cur) => {
    if (better(cur, best)) best = cur;
    // Adding toppings only raises the cost, so once we reach the target we can stop.
    if (i === toppingCosts.length || cur >= target) return;
    for (let k = 0; k < 3; k++) dfs(i + 1, cur + k * toppingCosts[i]);
  };
  for (const b of baseCosts) dfs(0, b);
  return best;
};

module.exports = { closestCost };
