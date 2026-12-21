export function minMoves(nums: number[]): number {
  const top = Math.max(...nums);
  let moves = 0;
  for (const x of nums) moves += top - x;
  return moves;
}
