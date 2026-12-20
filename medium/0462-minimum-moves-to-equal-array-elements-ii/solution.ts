export function minMoves2(nums: number[]): number {
  const sorted = [...nums].sort((a, b) => a - b);
  const median = sorted[sorted.length >> 1];
  let moves = 0;
  for (const x of sorted) moves += Math.abs(x - median);
  return moves;
}
