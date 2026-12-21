export function prefixConnected(words: string[], k: number): number {
  const count = new Map<string, number>();
  for (const w of words) {
    if (w.length < k) continue;
    const p = w.slice(0, k);
    count.set(p, (count.get(p) ?? 0) + 1);
  }
  let groups = 0;
  for (const c of count.values()) if (c >= 2) groups++;
  return groups;
}
