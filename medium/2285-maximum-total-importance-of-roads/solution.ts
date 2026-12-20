export function maximumImportance(n: number, roads: number[][]): number {
  const deg = new Array<number>(n).fill(0);
  for (const [a, b] of roads) {
    deg[a]++;
    deg[b]++;
  }
  deg.sort((x, y) => x - y);
  // the k-th smallest degree gets value k (1-based)
  let total = 0;
  for (let k = 0; k < n; k++) total += deg[k] * (k + 1);
  return total;
}
