export function minCostClimbingStairs(cost: number[]): number {
  let a = 0, b = 0; // cheapest cost to stand on step i - 2 and step i - 1
  for (let i = 2; i <= cost.length; i++) {
    [a, b] = [b, Math.min(b + cost[i - 1], a + cost[i - 2])];
  }
  return b;
}
