export function minBishopMoves(source: number[], target: number[]): number {
  const [sr, sc] = source;
  const [tr, tc] = target;
  if ((sr + sc) % 2 !== (tr + tc) % 2) return -1; // a bishop never changes square colour
  if (sr - sc === tr - tc || sr + sc === tr + tc) return 1; // already on a common diagonal
  return 2;
}
