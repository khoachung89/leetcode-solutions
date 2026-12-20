export function isNStraightHand(hand: number[], groupSize: number): boolean {
  if (hand.length % groupSize !== 0) return false;
  const count = new Map<number, number>();
  for (const card of hand) count.set(card, (count.get(card) ?? 0) + 1);
  const keys = [...count.keys()].sort((a, b) => a - b);
  for (const start of keys) {
    const need = count.get(start)!;
    if (need === 0) continue;
    // the smallest card left must start `need` groups start, start+1, ..., start+groupSize-1
    for (let v = start; v < start + groupSize; v++) {
      const have = count.get(v) ?? 0;
      if (have < need) return false;
      count.set(v, have - need);
    }
  }
  return true;
}
