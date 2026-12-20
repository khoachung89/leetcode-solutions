export function minimumCost(s: string): number {
  const n = s.length;
  let total = 0;
  for (let i = 1; i < n; i++) {
    // fix the boundary by flipping the prefix s[:i] or the suffix s[i:]
    if (s[i] !== s[i - 1]) total += Math.min(i, n - i);
  }
  return total;
}
