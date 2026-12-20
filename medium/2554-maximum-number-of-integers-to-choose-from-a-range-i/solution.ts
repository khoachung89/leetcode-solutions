export function maxCount(banned: number[], n: number, maxSum: number): number {
  const blocked = new Set(banned);
  let total = 0;
  let count = 0;
  for (let x = 1; x <= n; x++) {
    if (blocked.has(x)) continue;
    if (total + x > maxSum) break;
    total += x;
    count++;
  }
  return count;
}
