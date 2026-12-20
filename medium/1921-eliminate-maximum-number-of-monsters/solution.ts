export function eliminateMaximum(dist: number[], speed: number[]): number {
  const n = dist.length;
  const arrive: number[] = new Array(n + 1).fill(0); // monsters reaching the city at minute t
  for (let i = 0; i < n; i++) {
    const t = Math.ceil(dist[i] / speed[i]);
    if (t < n) arrive[t]++;
  }
  let arrived = 0;
  for (let t = 0; t < n; t++) {
    arrived += arrive[t];
    if (arrived > t) return t;
  }
  return n;
}
