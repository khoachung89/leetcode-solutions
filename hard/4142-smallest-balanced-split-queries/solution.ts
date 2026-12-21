export function balancedSplits(s: string, queries: string[]): number[] {
  const n = s.length;
  const first: number[] = new Array(26).fill(-1);
  const last: number[] = new Array(26).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] < 0) first[c] = i;
    last[c] = i;
  }
  const solve = (lo: number, hi: number): number => {
    const letters: number[] = [];
    for (let c = lo; c <= hi; c++) if (first[c] >= 0) letters.push(c);
    // f(i) = left distinct - right distinct never decreases and only changes at a
    // first or last occurrence, so the first zero is at 0 or at one of those.
    const cands = new Set<number>([0]);
    for (const c of letters) { cands.add(first[c]); cands.add(last[c]); }
    for (const i of [...cands].sort((a, b) => a - b)) {
      if (i > n - 2) break;
      let left = 0, right = 0;
      for (const c of letters) {
        if (first[c] <= i) left++;
        if (last[c] > i) right++;
      }
      if (left === right) return i;
      if (left > right) break; // f only grows from here
    }
    return -1;
  };
  const memo = new Map<string, number>();
  return queries.map((q) => {
    if (!memo.has(q)) memo.set(q, solve(q.charCodeAt(0) - 97, q.charCodeAt(1) - 97));
    return memo.get(q)!;
  });
}
