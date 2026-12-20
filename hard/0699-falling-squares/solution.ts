export function fallingSquares(positions: number[][]): number[] {
  // Compress the first and last covered cell of every square; overlap of inclusive cell
  // ranges is preserved, so the segment tree only needs these points.
  const set = new Set<number>();
  for (const [left, side] of positions) {
    set.add(left);
    set.add(left + side - 1);
  }
  const coords = [...set].sort((a, b) => a - b);
  const index = new Map<number, number>(coords.map((x, i) => [x, i]));
  const m = coords.length;
  const top = new Array<number>(4 * m).fill(0); // max height in the node's range
  const lazy = new Array<number>(4 * m).fill(0); // pending "set the whole range to this height" (0 = none)

  const push = (node: number): void => {
    if (lazy[node]) {
      for (const child of [2 * node, 2 * node + 1]) top[child] = lazy[child] = lazy[node];
      lazy[node] = 0;
    }
  };

  const query = (node: number, lo: number, hi: number, l: number, r: number): number => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return top[node];
    push(node);
    const mid = (lo + hi) >> 1;
    return Math.max(query(2 * node, lo, mid, l, r), query(2 * node + 1, mid + 1, hi, l, r));
  };

  const assign = (node: number, lo: number, hi: number, l: number, r: number, h: number): void => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      top[node] = lazy[node] = h;
      return;
    }
    push(node);
    const mid = (lo + hi) >> 1;
    assign(2 * node, lo, mid, l, r, h);
    assign(2 * node + 1, mid + 1, hi, l, r, h);
    top[node] = Math.max(top[2 * node], top[2 * node + 1]);
  };

  const result: number[] = [];
  let best = 0;
  for (const [left, side] of positions) {
    const l = index.get(left)!;
    const r = index.get(left + side - 1)!;
    const h = query(1, 0, m - 1, l, r) + side; // lands on the highest point under it
    assign(1, 0, m - 1, l, r, h);
    best = Math.max(best, h);
    result.push(best);
  }
  return result;
}
