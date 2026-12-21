export function minCosts(cost: number[]): number[] {
  // reaching position i means paying someone at or before i; the cheapest one wins
  const answer: number[] = [];
  let best = cost[0];
  for (const c of cost) {
    best = Math.min(best, c);
    answer.push(best);
  }
  return answer;
}
