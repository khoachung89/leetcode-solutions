export function findLeastNumOfUniqueInts(arr: number[], k: number): number {
  const count = new Map<number, number>();
  for (const x of arr) count.set(x, (count.get(x) ?? 0) + 1);
  const freqs = [...count.values()].sort((a, b) => a - b); // rarest values first
  let remaining = freqs.length;
  for (const f of freqs) {
    if (k < f) break; // cannot wipe out this value (or any later, larger one)
    k -= f;
    remaining--;
  }
  return remaining;
}
