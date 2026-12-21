export function minimumChairs(s: string): number {
  let inside = 0;
  let best = 0;
  for (const ch of s) {
    inside += ch === "E" ? 1 : -1;
    best = Math.max(best, inside);
  }
  return best;
}
