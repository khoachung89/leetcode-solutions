export function separateSquares(squares: number[][]): number {
  const xs = [...new Set(squares.flatMap(([x, , l]) => [x, x + l]))].sort((a, b) => a - b);
  const index = new Map<number, number>(xs.map((v, i) => [v, i]));
  const m = xs.length - 1; // number of elementary x-intervals
  const cover: number[] = new Array(4 * m).fill(0);
  const length: number[] = new Array(4 * m).fill(0); // covered width inside each node

  const update = (node: number, lo: number, hi: number, a: number, b: number, delta: number): void => {
    if (b <= lo || hi <= a) return;
    if (a <= lo && hi <= b) {
      cover[node] += delta;
    } else {
      const mid = (lo + hi) >> 1;
      update(2 * node, lo, mid, a, b, delta);
      update(2 * node + 1, mid, hi, a, b, delta);
    }
    if (cover[node] > 0) length[node] = xs[hi] - xs[lo];
    else if (hi - lo === 1) length[node] = 0;
    else length[node] = length[2 * node] + length[2 * node + 1];
  };

  const events: [number, number, number, number][] = [];
  for (const [x, y, l] of squares) {
    events.push([y, 1, index.get(x)!, index.get(x + l)!]);
    events.push([y + l, -1, index.get(x)!, index.get(x + l)!]);
  }
  events.sort((p, q) => p[0] - q[0] || p[1] - q[1]);

  const strips: [number, number, number][] = []; // bottom y, height, covered width
  let total = 0;
  let prevY = events[0][0];
  for (const [y, delta, a, b] of events) {
    if (y > prevY) {
      const width = length[1];
      strips.push([prevY, y - prevY, width]);
      total += width * (y - prevY);
      prevY = y;
    }
    update(1, 0, m, a, b, delta);
  }

  const half = total / 2;
  let acc = 0;
  for (const [bottom, height, width] of strips) {
    if (width > 0 && acc + width * height >= half) return bottom + (half - acc) / width;
    acc += width * height;
  }
  return prevY;
}
