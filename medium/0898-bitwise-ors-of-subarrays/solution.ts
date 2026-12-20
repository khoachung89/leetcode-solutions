export function subarrayBitwiseORs(arr: number[]): number {
  const seen = new Set<number>();
  let cur = new Set<number>(); // OR values of all subarrays ending at the current index
  for (const x of arr) {
    // Extending a subarray only adds bits, so there are at most ~30 distinct values here.
    const next = new Set<number>([x]);
    for (const y of cur) next.add(y | x);
    cur = next;
    for (const v of cur) seen.add(v);
  }
  return seen.size;
}
