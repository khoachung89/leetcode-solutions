export function longestBalanced(s: string): number {
  const n = s.length;
  let best = 0;

  // 1) one distinct letter: the longest run of equal letters
  let run = 0;
  for (let i = 0; i < n; i++) {
    run = i > 0 && s[i - 1] === s[i] ? run + 1 : 1;
    best = Math.max(best, run);
  }

  // 2) exactly two letters x, y (the third letter absent):
  //    equal prefix values of (cx - cy, cz) mean equal x/y counts and no z between
  const W = 2 * n + 1;
  for (const [x, y] of [["a", "b"], ["a", "c"], ["b", "c"]]) {
    const first = new Map<number, number>([[n * (n + 1), -1]]); // key of (0, 0)
    let cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < n; i++) {
      const ch = s[i];
      if (ch === x) cx++;
      else if (ch === y) cy++;
      else cz++;
      const key = (cx - cy + n) * (n + 1) + cz;
      const at = first.get(key);
      if (at !== undefined) best = Math.max(best, i - at);
      else first.set(key, i);
    }
  }

  // 3) all three letters: equal prefix values of (ca - cb, cb - cc)
  const first = new Map<number, number>([[n * W + n, -1]]); // key of (0, 0)
  let ca = 0, cb = 0, cc = 0;
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (ch === "a") ca++;
    else if (ch === "b") cb++;
    else cc++;
    const key = (ca - cb + n) * W + (cb - cc + n);
    const at = first.get(key);
    if (at !== undefined) best = Math.max(best, i - at);
    else first.set(key, i);
  }
  return best;
}
