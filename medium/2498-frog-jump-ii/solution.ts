export function maxJump(stones: number[]): number {
  let best = stones[1] - stones[0];
  for (let i = 2; i < stones.length; i++) {
    best = Math.max(best, stones[i] - stones[i - 2]);
  }
  return best;
}
