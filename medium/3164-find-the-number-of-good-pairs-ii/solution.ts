export function numberOfPairs(nums1: number[], nums2: number[], k: number): number {
  let top = 0;
  for (const a of nums1) if (a % k === 0) top = Math.max(top, a / k);
  if (top === 0) return 0;
  const reduced: number[] = new Array(top + 1).fill(0);
  for (const a of nums1) if (a % k === 0) reduced[a / k]++;
  const times = new Map<number, number>();
  for (const b of nums2) times.set(b, (times.get(b) ?? 0) + 1);
  let total = 0;
  for (const [b, t] of times) {
    let hits = 0;
    for (let m = b; m <= top; m += b) hits += reduced[m];
    total += hits * t;
  }
  return total;
}
