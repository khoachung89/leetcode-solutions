export function minimumCost(
  cost1: number,
  cost2: number,
  costBoth: number,
  need1: number,
  need2: number,
): number {
  // k combined items, the rest bought separately
  const cost = (k: number): number =>
    k * costBoth + Math.max(0, need1 - k) * cost1 + Math.max(0, need2 - k) * cost2;
  // the cost is piecewise linear in k, so a minimum sits at an end or a bend
  return Math.min(cost(0), cost(Math.min(need1, need2)), cost(Math.max(need1, need2)));
}
