export function bestHand(ranks: number[], suits: string[]): string {
  if (suits.every((s) => s === suits[0])) return "Flush";
  const count = new Map<number, number>();
  let most = 0;
  for (const r of ranks) {
    const c = (count.get(r) ?? 0) + 1;
    count.set(r, c);
    most = Math.max(most, c);
  }
  if (most >= 3) return "Three of a Kind";
  if (most === 2) return "Pair";
  return "High Card";
}
