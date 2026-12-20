export function nearestValidPoint(x: number, y: number, points: number[][]): number {
  let bestIdx = -1, bestDist = Infinity;
  for (let i = 0; i < points.length; i++) {
    const [px, py] = points[i];
    if (px === x || py === y) {
      const d = Math.abs(px - x) + Math.abs(py - y);
      if (d < bestDist) { // strict: the earlier index wins ties
        bestIdx = i;
        bestDist = d;
      }
    }
  }
  return bestIdx;
}
