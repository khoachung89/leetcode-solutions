export function minTimeMaxPower(
  n: number,
  edges: number[][],
  power: number,
  cost: number[],
  source: number,
  target: number,
): number[] {
  // dist[p][v] = least time to stand at v with exactly p power left (times stay below 2^53)
  const dist = Array.from({ length: power + 1 }, () => new Float64Array(n).fill(Infinity));
  dist[power][source] = 0;
  // every move spends cost >= 1, so power only falls: sweep levels from high to low
  for (let p = power; p > 0; p--) {
    const row = dist[p];
    for (const [u, v, t] of edges) {
      if (row[u] < Infinity && p >= cost[u]) {
        const q = p - cost[u];
        if (row[u] + t < dist[q][v]) dist[q][v] = row[u] + t;
      }
    }
  }
  let bestTime = Infinity, bestPower = -1;
  for (let p = power; p >= 0; p--) {
    // high power first, so ties keep the larger power
    if (dist[p][target] < bestTime) {
      bestTime = dist[p][target];
      bestPower = p;
    }
  }
  return bestTime === Infinity ? [-1, -1] : [bestTime, bestPower];
}
