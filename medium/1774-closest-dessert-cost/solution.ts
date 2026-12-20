export function closestCost(baseCosts: number[], toppingCosts: number[], target: number): number {
  let best = baseCosts[0];
  const better = (c: number, b: number): boolean => {
    const dc = Math.abs(c - target), db = Math.abs(b - target);
    return dc < db || (dc === db && c < b);
  };
  const dfs = (i: number, cur: number): void => {
    if (better(cur, best)) best = cur;
    // Adding toppings only raises the cost, so once we reach the target we can stop.
    if (i === toppingCosts.length || cur >= target) return;
    for (let k = 0; k < 3; k++) dfs(i + 1, cur + k * toppingCosts[i]);
  };
  for (const b of baseCosts) dfs(0, b);
  return best;
}
