export function minCost(basket1: number[], basket2: number[]): number {
  const diff = new Map<number, number>(); // value -> count in basket1 - count in basket2
  let cheapest = Infinity;
  for (const v of basket1) { diff.set(v, (diff.get(v) ?? 0) + 1); cheapest = Math.min(cheapest, v); }
  for (const v of basket2) { diff.set(v, (diff.get(v) ?? 0) - 1); cheapest = Math.min(cheapest, v); }
  const moves: number[] = []; // fruits that must change basket, from either side
  for (const [v, d] of diff) {
    if (d % 2 !== 0) return -1; // an odd total of v can never be split evenly
    for (let t = 0; t < Math.abs(d) / 2; t++) moves.push(v);
  }
  moves.sort((a, b) => a - b);
  let cost = 0;
  for (let i = 0; i < moves.length / 2; i++) cost += Math.min(moves[i], 2 * cheapest);
  return cost;
}
