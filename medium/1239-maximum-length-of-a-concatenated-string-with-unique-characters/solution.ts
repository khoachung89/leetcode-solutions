export function maxLength(arr: string[]): number {
  // keep only words without repeated letters, each as a 26-bit mask
  const masks: number[] = [];
  for (const word of arr) {
    let mask = 0;
    let ok = true;
    for (const ch of word) {
      const bit = 1 << (ch.charCodeAt(0) - 97);
      if (mask & bit) {
        ok = false;
        break;
      }
      mask |= bit;
    }
    if (ok) masks.push(mask);
  }

  const popcount = (x: number): number => {
    let c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  };

  let best = 0;
  const dfs = (i: number, used: number): void => {
    best = Math.max(best, popcount(used));
    for (let k = i; k < masks.length; k++) {
      if ((used & masks[k]) === 0) dfs(k + 1, used | masks[k]);
    }
  };
  dfs(0, 0);
  return best;
}
