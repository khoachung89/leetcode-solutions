export function maxOperations(nums: number[], k: number): number {
  const waiting = new Map<number, number>(); // value -> how many copies are still unpaired
  let ops = 0;
  for (const x of nums) {
    const need = k - x;
    const c = waiting.get(need) ?? 0;
    if (c > 0) {
      waiting.set(need, c - 1);
      ops++;
    } else {
      waiting.set(x, (waiting.get(x) ?? 0) + 1);
    }
  }
  return ops;
}
