export function shortestSequence(rolls: number[], k: number): number {
  const seen = new Set<number>();
  let complete = 0; // number of blocks that contain every face 1..k
  for (const r of rolls) {
    seen.add(r);
    if (seen.size === k) {
      complete++;
      seen.clear();
    }
  }
  return complete + 1;
}
