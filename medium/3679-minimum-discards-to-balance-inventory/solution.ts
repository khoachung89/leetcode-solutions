export function minArrivalsToDiscard(arrivals: number[], w: number, m: number): number {
  const n = arrivals.length;
  const kept: boolean[] = new Array(n).fill(false);
  const count = new Map<number, number>(); // kept items of each type inside the current window
  let discards = 0;
  for (let i = 0; i < n; i++) {
    // day i - w leaves the window [i - w + 1, i]
    if (i >= w && kept[i - w]) count.set(arrivals[i - w], count.get(arrivals[i - w])! - 1);
    const c = count.get(arrivals[i]) || 0;
    if (c >= m) discards++;
    else {
      count.set(arrivals[i], c + 1);
      kept[i] = true;
    }
  }
  return discards;
}
