export function valueAfterKSeconds(n: number, k: number): number {
  const MOD = 1000000007;
  const a: number[] = new Array(n).fill(1);
  for (let t = 0; t < k; t++) {
    // one second = one prefix-sum pass
    for (let i = 1; i < n; i++) a[i] = (a[i] + a[i - 1]) % MOD;
  }
  return a[n - 1];
}
