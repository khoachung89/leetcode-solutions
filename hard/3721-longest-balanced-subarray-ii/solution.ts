export function longestBalanced(nums: number[]): number {
  const n = nums.length;
  const mn = new Array<number>(4 * n).fill(0);
  const mx = new Array<number>(4 * n).fill(0);
  const lz = new Array<number>(4 * n).fill(0);
  const apply = (node: number, v: number): void => {
    mn[node] += v;
    mx[node] += v;
    lz[node] += v;
  };
  const push = (node: number): void => {
    if (lz[node] !== 0) {
      apply(2 * node, lz[node]);
      apply(2 * node + 1, lz[node]);
      lz[node] = 0;
    }
  };
  const update = (node: number, lo: number, hi: number, l: number, r: number, v: number): void => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      apply(node, v);
      return;
    }
    push(node);
    const mid = (lo + hi) >> 1;
    update(2 * node, lo, mid, l, r, v);
    update(2 * node + 1, mid + 1, hi, l, r, v);
    mn[node] = Math.min(mn[2 * node], mn[2 * node + 1]);
    mx[node] = Math.max(mx[2 * node], mx[2 * node + 1]);
  };
  // first index l <= r with f[l] == 0 (f moves by at most 1 between neighbours)
  const leftmostZero = (node: number, lo: number, hi: number, r: number): number => {
    if (lo > r) return -1;
    if (hi <= r && (mn[node] > 0 || mx[node] < 0)) return -1;
    if (lo === hi) return lo;
    push(node);
    const mid = (lo + hi) >> 1;
    const res = leftmostZero(2 * node, lo, mid, r);
    if (res !== -1) return res;
    return leftmostZero(2 * node + 1, mid + 1, hi, r);
  };
  const last = new Map<number, number>();
  let best = 0;
  for (let r = 0; r < n; r++) {
    const x = nums[r];
    const prev = last.has(x) ? (last.get(x) as number) : -1;
    last.set(x, r);
    update(1, 0, n - 1, prev + 1, r, x % 2 === 0 ? 1 : -1);
    const l = leftmostZero(1, 0, n - 1, r);
    if (l !== -1 && r - l + 1 > best) best = r - l + 1;
  }
  return best;
}
