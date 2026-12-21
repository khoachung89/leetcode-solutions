export function minLength(s: string, numOps: number): number {
  const n = s.length;
  const runs: number[] = []; // lengths of the blocks of equal characters
  for (let i = 0; i < n; ) {
    let j = i;
    while (j < n && s[j] === s[i]) j++;
    runs.push(j - i);
    i = j;
  }
  const feasible = (m: number): boolean => {
    if (m === 1) {
      // the string must alternate; compare with "0101..." and with "1010..."
      let diff = 0;
      for (let i = 0; i < n; i++) if (s.charCodeAt(i) - 48 !== i % 2) diff++;
      return Math.min(diff, n - diff) <= numOps;
    }
    // a run of length L needs floor(L / (m + 1)) flips to break it into pieces of at most m
    let ops = 0;
    for (const len of runs) ops += Math.floor(len / (m + 1));
    return ops <= numOps;
  };
  let lo = 1, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
