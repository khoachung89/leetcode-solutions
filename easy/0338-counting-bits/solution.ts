export function countBits(n: number): number[] {
  // i and i >> 1 share every bit except the lowest one.
  const ans: number[] = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
  return ans;
}
