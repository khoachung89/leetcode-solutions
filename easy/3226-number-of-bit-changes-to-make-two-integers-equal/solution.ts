export function minChanges(n: number, k: number): number {
  // only 1 -> 0 changes are allowed, so k's ones must already be in n
  if ((n & k) !== k) return -1;
  let x = n ^ k, cnt = 0;
  while (x) {
    x &= x - 1;
    cnt++;
  }
  return cnt;
}
