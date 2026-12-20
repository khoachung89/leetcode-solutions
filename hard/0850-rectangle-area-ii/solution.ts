const MOD = 1000000007n;

export function rectangleArea(rectangles: number[][]): number {
  const ys = [...new Set(rectangles.flatMap((r) => [r[1], r[3]]))].sort((a, b) => a - b);
  const index = new Map<number, number>(ys.map((y, i) => [y, i] as [number, number]));
  // events: [x, +1 when a rectangle opens / -1 when it closes, y1, y2]
  const events: [number, number, number, number][] = [];
  for (const [x1, y1, x2, y2] of rectangles) {
    events.push([x1, 1, y1, y2]);
    events.push([x2, -1, y1, y2]);
  }
  events.sort((a, b) => a[0] - b[0]);
  const cover: number[] = new Array(ys.length).fill(0); // open rectangles over the strip ys[i]..ys[i+1]
  let covered = 0; // total covered length on the sweep line
  let prevX = events.length > 0 ? events[0][0] : 0;
  let area = 0n;
  for (const [x, delta, y1, y2] of events) {
    // covered and the width are both up to 1e9, so multiply as BigInt to stay exact
    area = (area + BigInt(covered) * BigInt(x - prevX)) % MOD;
    prevX = x;
    for (let i = index.get(y1)!; i < index.get(y2)!; i++) cover[i] += delta;
    covered = 0;
    for (let i = 0; i + 1 < ys.length; i++) if (cover[i] > 0) covered += ys[i + 1] - ys[i];
  }
  return Number(area);
}
