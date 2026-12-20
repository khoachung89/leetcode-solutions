export function kthFactor(n: number, k: number): number {
  // Small factors i <= sqrt(n), ascending.
  let i = 1;
  for (; i * i <= n; i++) {
    if (n % i === 0 && --k === 0) return i;
  }
  // Large partners n / i, ascending as i goes back down.
  for (i--; i >= 1; i--) {
    if (n % i === 0 && i * i !== n && --k === 0) return n / i;
  }
  return -1;
}
