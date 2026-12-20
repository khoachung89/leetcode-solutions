export function minimizedMaximum(n: number, quantities: number[]): number {
  const storesNeeded = (cap: number): number => {
    let stores = 0;
    for (const q of quantities) stores += Math.ceil(q / cap);
    return stores;
  };
  let lo = 1;
  let hi = Math.max(...quantities);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (storesNeeded(mid) <= n) hi = mid; // mid works, try smaller
    else lo = mid + 1;
  }
  return lo;
}
