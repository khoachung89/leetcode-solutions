export function maxUniqueSplit(s: string): number {
  const n = s.length;
  const used = new Set<string>();
  let best = 0;
  const dfs = (start: number, count: number): void => {
    // even one piece per remaining character cannot beat best
    if (count + (n - start) <= best) return;
    if (start === n) { best = count; return; }
    for (let end = start + 1; end <= n; end++) {
      const piece = s.slice(start, end);
      if (!used.has(piece)) {
        used.add(piece);
        dfs(end, count + 1);
        used.delete(piece);
      }
    }
  };
  dfs(0, 0);
  return best;
}
