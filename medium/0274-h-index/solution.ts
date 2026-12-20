export function hIndex(citations: number[]): number {
  const n = citations.length;
  // count[c] = papers with c citations; anything above n is capped at n
  const count: number[] = new Array(n + 1).fill(0);
  for (const c of citations) count[Math.min(c, n)]++;
  let papers = 0; // papers with at least h citations
  for (let h = n; h >= 0; h--) {
    papers += count[h];
    if (papers >= h) return h;
  }
  return 0;
}
