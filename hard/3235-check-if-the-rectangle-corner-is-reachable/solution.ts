export function canReachCorner(xCorner: number, yCorner: number, circles: number[][]): boolean {
  // Products reach about 4e18, so the geometry runs on BigInt.
  const X = BigInt(xCorner), Y = BigInt(yCorner);
  const cs: bigint[][] = circles.map(([x, y, r]) => [BigInt(x), BigInt(y), BigInt(r)]);
  const n = cs.length;
  const abs = (v: bigint): bigint => (v < 0n ? -v : v);
  const covers = (cx: bigint, cy: bigint, r: bigint, px: bigint, py: bigint): boolean =>
    (cx - px) * (cx - px) + (cy - py) * (cy - py) <= r * r;
  const touchesTopLeft = ([x, y, r]: bigint[]): boolean =>
    (x <= X && abs(y - Y) <= r) || (y <= Y && x <= r) || (y > Y && covers(x, y, r, 0n, Y));
  const touchesBottomRight = ([x, y, r]: bigint[]): boolean =>
    (y <= Y && abs(x - X) <= r) || (x <= X && y <= r) || (x > X && covers(x, y, r, X, 0n));
  const linked = ([x1, y1, r1]: bigint[], [x2, y2, r2]: bigint[]): boolean => {
    const dx = x1 - x2, dy = y1 - y2, rs = r1 + r2;
    if (dx * dx + dy * dy > rs * rs) return false;
    return x1 * r2 + x2 * r1 < rs * X && y1 * r2 + y2 * r1 < rs * Y;
  };

  for (const [x, y, r] of cs) {
    if (covers(x, y, r, 0n, 0n) || covers(x, y, r, X, Y)) return false;
  }
  const seen: boolean[] = new Array(n).fill(false);
  for (let s = 0; s < n; s++) {
    if (seen[s] || !touchesTopLeft(cs[s])) continue;
    seen[s] = true;
    const stack: number[] = [s];
    while (stack.length) {
      const i = stack.pop()!;
      if (touchesBottomRight(cs[i])) return false;
      for (let j = 0; j < n; j++) {
        if (!seen[j] && linked(cs[i], cs[j])) {
          seen[j] = true;
          stack.push(j);
        }
      }
    }
  }
  return true;
}
