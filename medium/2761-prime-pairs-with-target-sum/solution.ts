export function findPrimePairs(n: number): number[][] {
  if (n < 4) return [];
  const composite = new Uint8Array(n + 1);
  composite[0] = composite[1] = 1;
  for (let i = 2; i * i <= n; i++) {
    if (!composite[i]) for (let j = i * i; j <= n; j += i) composite[j] = 1;
  }
  const ans: number[][] = [];
  for (let x = 2; x <= n / 2; x++) {
    if (!composite[x] && !composite[n - x]) ans.push([x, n - x]);
  }
  return ans;
}
