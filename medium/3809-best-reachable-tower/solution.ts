export function bestTower(towers: number[][], center: number[], radius: number): number[] {
  const [cx, cy] = center;
  let bq = -1, bx = -1, by = -1;
  for (const [x, y, q] of towers) {
    if (Math.abs(x - cx) + Math.abs(y - cy) > radius) continue;
    if (q > bq || (q === bq && (x < bx || (x === bx && y < by)))) {
      bq = q;
      bx = x;
      by = y;
    }
  }
  return [bx, by];
}
