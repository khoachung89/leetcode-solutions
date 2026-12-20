export function minStoneSum(piles: number[], k: number): number {
  // bucket counts by pile size: always halve a pile of the largest size first
  let top = 0;
  for (const p of piles) top = Math.max(top, p);
  const cnt = new Array<number>(top + 1).fill(0);
  for (const p of piles) cnt[p]++;
  let v = top;
  while (v > 1 && k > 0) {
    if (cnt[v] > 0) {
      const t = Math.min(cnt[v], k); // halve t piles of size v at once
      cnt[v] -= t;
      cnt[v - Math.floor(v / 2)] += t;
      k -= t;
      if (cnt[v] > 0) continue;
    }
    v--;
  }
  let total = 0;
  for (let i = 1; i <= top; i++) total += i * cnt[i];
  return total;
}
