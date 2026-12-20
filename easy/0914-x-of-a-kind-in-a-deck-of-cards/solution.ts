export function hasGroupsSizeX(deck: number[]): boolean {
  const count = new Map<number, number>();
  for (const card of deck) count.set(card, (count.get(card) ?? 0) + 1);
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  let g = 0;
  for (const c of count.values()) g = gcd(g, c); // a group size must divide every count
  return g >= 2;
}
