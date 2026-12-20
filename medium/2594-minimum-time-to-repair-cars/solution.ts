export function repairCars(ranks: number[], cars: number): number {
  const isqrt = (q: number): number => {
    let k = Math.floor(Math.sqrt(q));
    while (k * k > q) k--;
    while ((k + 1) * (k + 1) <= q) k++;
    return k;
  };
  const repaired = (t: number): number => {
    let total = 0;
    for (const r of ranks) total += isqrt(Math.floor(t / r));
    return total;
  };
  let lo = 1;
  let hi = Math.min(...ranks) * cars * cars;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (repaired(mid) >= cars) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
