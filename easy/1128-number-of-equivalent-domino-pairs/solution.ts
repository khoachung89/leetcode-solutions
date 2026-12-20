export function numEquivDominoPairs(dominoes: number[][]): number {
  // Values are 1..9, so (small, large) packs into a two-digit key 11..99.
  const count: number[] = new Array(100).fill(0);
  let pairs = 0;
  for (const [a, b] of dominoes) {
    const key = a <= b ? a * 10 + b : b * 10 + a;
    pairs += count[key]; // pair this domino with every earlier equal one
    count[key]++;
  }
  return pairs;
}
