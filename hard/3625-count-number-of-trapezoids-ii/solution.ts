export function countTrapezoids(points: number[][]): number {
  const gcd = (a: number, b: number): number => {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { [a, b] = [b, a % b]; }
    return a;
  };
  const bySlope = new Map<number, number>(), byLine = new Map<number, number>();
  const byMid = new Map<number, number>(), byMidSlope = new Map<number, number>();
  const bump = (m: Map<number, number>, key: number): number => { const v = m.get(key) || 0; m.set(key, v + 1); return v; };
  let pairsParallel = 0; // pairs of parallel segments on different lines
  let pairsSameMid = 0;  // pairs of segments sharing a midpoint, not collinear
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = points[i];
    for (let j = i + 1; j < n; j++) {
      const [x2, y2] = points[j];
      let dx = x2 - x1, dy = y2 - y1;
      const g = gcd(dx, dy);
      dx /= g; dy /= g;
      if (dx < 0 || (dx === 0 && dy < 0)) { dx = -dx; dy = -dy; }
      // numeric keys (all below 2^53)
      const slope = dx * 4001 + (dy + 2000);
      const line = slope * 8000001 + (dy * x1 - dx * y1 + 4000000);
      const mid = (x1 + x2 + 2000) * 4001 + (y1 + y2 + 2000);
      const midSlope = mid * 8007001 + slope;
      // the new segment pairs with every earlier one
      pairsParallel += bump(bySlope, slope) - bump(byLine, line);
      pairsSameMid += bump(byMid, mid) - bump(byMidSlope, midSlope);
    }
  }
  // every parallelogram was counted twice among parallel pairs
  return pairsParallel - pairsSameMid;
}
