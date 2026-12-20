export function gridIllumination(n: number, lamps: number[][], queries: number[][]): number[] {
  // String keys: r * n + c could exceed 2^53 when n is near 10^9.
  const on = new Set<string>();
  const rows = new Map<number, number>(), cols = new Map<number, number>();
  const diag = new Map<number, number>(), anti = new Map<number, number>();
  const add = (m: Map<number, number>, k: number, d: number) => m.set(k, (m.get(k) ?? 0) + d);
  const has = (m: Map<number, number>, k: number) => (m.get(k) ?? 0) > 0;
  const toggle = (r: number, c: number, d: number) => {
    add(rows, r, d);
    add(cols, c, d);
    add(diag, r - c, d);
    add(anti, r + c, d);
  };

  for (const [r, c] of lamps) {
    const key = r + "," + c;
    if (on.has(key)) continue;
    on.add(key);
    toggle(r, c, 1);
  }

  const ans: number[] = [];
  for (const [r, c] of queries) {
    const lit = has(rows, r) || has(cols, c) || has(diag, r - c) || has(anti, r + c);
    ans.push(lit ? 1 : 0);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const rr = r + dr, cc = c + dc;
        const key = rr + "," + cc;
        if (on.has(key)) {
          on.delete(key);
          toggle(rr, cc, -1);
        }
      }
    }
  }
  return ans;
}
