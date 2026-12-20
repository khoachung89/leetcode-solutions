export function numPairsDivisibleBy60(time: number[]): number {
  const count: number[] = new Array(60).fill(0); // count[r] = songs seen with duration % 60 == r
  let pairs = 0;
  for (const t of time) {
    const r = t % 60;
    pairs += count[(60 - r) % 60];
    count[r]++;
  }
  return pairs;
}
