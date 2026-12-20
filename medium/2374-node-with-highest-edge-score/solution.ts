export function edgeScore(edges: number[]): number {
  const n = edges.length;
  const score: number[] = new Array(n).fill(0);
  for (let i = 0; i < n; i++) score[edges[i]] += i;
  let best = 0;
  for (let v = 1; v < n; v++) {
    if (score[v] > score[best]) best = v; // strict: ties keep the smaller index
  }
  return best;
}
