export function canBeEqual(target: number[], arr: number[]): boolean {
  // Reversals of length 2 are adjacent swaps, which can reach any ordering,
  // so only the multiset of values matters.
  if (target.length !== arr.length) return false;
  const count = new Map<number, number>();
  for (const x of target) count.set(x, (count.get(x) ?? 0) + 1);
  for (const x of arr) {
    const c = count.get(x) ?? 0;
    if (c === 0) return false;
    count.set(x, c - 1);
  }
  return true;
}
