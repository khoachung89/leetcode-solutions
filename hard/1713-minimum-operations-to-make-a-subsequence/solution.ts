export function minOperations(target: number[], arr: number[]): number {
  const pos = new Map<number, number>(); // target values are distinct
  target.forEach((v, i) => pos.set(v, i));
  const tails: number[] = []; // tails[L] = smallest tail of an increasing run of length L + 1
  for (const v of arr) {
    const i = pos.get(v);
    if (i === undefined) continue;
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < i) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = i;
  }
  return target.length - tails.length;
}
