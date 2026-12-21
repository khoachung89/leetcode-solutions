export function countCompleteDayPairs(hours: number[]): number {
  const seen = new Array<number>(24).fill(0); // seen[r] = earlier hours with remainder r
  let pairs = 0;
  for (const h of hours) {
    const r = h % 24;
    pairs += seen[(24 - r) % 24];
    seen[r]++;
  }
  return pairs;
}
