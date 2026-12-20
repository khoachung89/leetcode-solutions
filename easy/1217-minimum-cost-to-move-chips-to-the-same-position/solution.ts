export function minCostToMoveChips(position: number[]): number {
  let odd = 0;
  for (const p of position) odd += p & 1;
  return Math.min(odd, position.length - odd);
}
