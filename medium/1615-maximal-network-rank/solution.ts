export function maximalNetworkRank(n: number, roads: number[][]): number {
  const degree = new Array<number>(n).fill(0);
  const connected: boolean[][] = Array.from({ length: n }, () => new Array<boolean>(n).fill(false));
  for (const [a, b] of roads) {
    degree[a]++;
    degree[b]++;
    connected[a][b] = connected[b][a] = true;
  }
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // A road between i and j is counted in both degrees but is only one road.
      best = Math.max(best, degree[i] + degree[j] - (connected[i][j] ? 1 : 0));
    }
  }
  return best;
}
