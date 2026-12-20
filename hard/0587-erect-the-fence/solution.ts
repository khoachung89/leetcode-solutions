export function outerTrees(trees: number[][]): number[][] {
  // > 0: o -> a -> b turns left, < 0: right, 0: the three points are collinear.
  const cross = (o: number[], a: number[], b: number[]): number =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const pts = [...trees].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const chain = (order: number[][]): number[][] => {
    const hull: number[][] = [];
    for (const p of order) {
      // Pop only on a strict right turn, so points lying on an edge stay on the fence.
      while (hull.length >= 2 && cross(hull[hull.length - 2], hull[hull.length - 1], p) < 0) hull.pop();
      hull.push(p);
    }
    return hull;
  };
  // Andrew's monotone chain: lower hull left to right, upper hull right to left.
  // When every point is collinear both chains hold all of them, so merge without duplicates.
  const seen = new Set<string>();
  const result: number[][] = [];
  for (const p of [...chain(pts), ...chain([...pts].reverse())]) {
    const key = p[0] + "," + p[1];
    if (!seen.has(key)) {
      seen.add(key);
      result.push(p);
    }
  }
  return result;
}
