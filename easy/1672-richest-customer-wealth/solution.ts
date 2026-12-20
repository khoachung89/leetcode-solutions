export function maximumWealth(accounts: number[][]): number {
  let best = 0;
  for (const row of accounts) {
    let total = 0;
    for (const money of row) total += money;
    best = Math.max(best, total);
  }
  return best;
}
