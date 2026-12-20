export function minimumCardPickup(cards: number[]): number {
  const last = new Map<number, number>(); // card value -> latest index seen
  let best = cards.length + 1;
  for (let i = 0; i < cards.length; i++) {
    const v = cards[i];
    const prev = last.get(v);
    if (prev !== undefined) best = Math.min(best, i - prev + 1);
    last.set(v, i);
  }
  return best <= cards.length ? best : -1;
}
