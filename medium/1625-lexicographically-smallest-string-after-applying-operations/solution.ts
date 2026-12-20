export function findLexSmallestString(s: string, a: number, b: number): string {
  const n = s.length;
  const seen = new Set<string>([s]);
  const queue: string[] = [s];
  let best = s;
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    if (cur < best) best = cur;
    // operation 1: add a to every odd index (digits wrap around 9 -> 0)
    let added = "";
    for (let i = 0; i < n; i++) {
      added += i % 2 === 1 ? String((cur.charCodeAt(i) - 48 + a) % 10) : cur[i];
    }
    // operation 2: rotate right by b
    const rotated = cur.slice(n - b) + cur.slice(0, n - b);
    for (const nxt of [added, rotated]) {
      if (!seen.has(nxt)) {
        seen.add(nxt);
        queue.push(nxt);
      }
    }
  }
  return best;
}
