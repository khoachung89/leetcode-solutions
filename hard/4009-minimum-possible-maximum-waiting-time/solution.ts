export function minMaxWaitingTime(demand: number[], fuel: number[]): number {
  // State when car i becomes allowed: (fuel left in 0, fuel left in 1,
  // time until dispenser 0 is free, time until dispenser 1 is free), all relative
  // to the moment car i is allowed. Value: smallest max wait so far.
  // Waiting offsets never exceed max(demand) <= 20, so the state space is small.
  const enc = (f0: number, f1: number, a0: number, a1: number): number =>
    ((f0 * 51 + f1) * 21 + a0) * 21 + a1;
  let states = new Map<number, number>([[enc(fuel[0], fuel[1], 0, 0), 0]]);
  let served = 0;
  for (const d of demand) {
    const nxt = new Map<number, number>();
    const relax = (key: number, val: number): void => {
      const cur = nxt.get(key);
      if (cur === undefined || val < cur) nxt.set(key, val);
    };
    for (const [key, w] of states) {
      const a1 = key % 21;
      const a0 = Math.floor(key / 21) % 21;
      const f1 = Math.floor(key / 441) % 51;
      const f0 = Math.floor(key / (441 * 51));
      if (f0 >= d) relax(enc(f0 - d, f1, d, Math.max(0, a1 - a0)), Math.max(w, a0));
      if (f1 >= d) relax(enc(f0, f1 - d, Math.max(0, a0 - a1), d), Math.max(w, a1));
    }
    if (nxt.size === 0) break; // no choice can serve this car: every path stops here
    states = nxt;
    served++;
  }
  if (served === 0) return -1;
  let best = Infinity;
  for (const w of states.values()) best = Math.min(best, w);
  return best;
}
