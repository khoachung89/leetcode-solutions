export function findXSum(nums: number[], k: number, x: number): number[] {
  const n = nums.length;
  const distinct = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map<number, number>(distinct.map((v, r) => [v, r]));
  const m = distinct.length;
  // Bigger key = higher priority: more frequent, then larger value (key < 2^53).
  const key = (f: number, v: number): number => f * m + rank.get(v)!;

  // Pass 1: collect every (frequency, value) pair that will ever be present.
  let freq = new Map<number, number>();
  const keys = new Set<number>();
  const bump = (v: number, d: number): void => {
    const f = (freq.get(v) ?? 0) + d;
    freq.set(v, f);
    if (f > 0) keys.add(key(f, v));
  };
  for (let i = 0; i < n; i++) {
    bump(nums[i], 1);
    if (i >= k) bump(nums[i - k], -1);
  }
  const order = [...keys].sort((a, b) => b - a); // position 1 = highest priority
  const pos = new Map<number, number>(order.map((kk, i) => [kk, i + 1]));
  const size = order.length;
  const cnt = new Array<number>(size + 1).fill(0);
  const sm = new Array<number>(size + 1).fill(0); // sums stay below 2^53 (at most 1e5 * 1e9)
  const update = (p: number, dc: number, ds: number): void => {
    for (; p <= size; p += p & -p) {
      cnt[p] += dc;
      sm[p] += ds;
    }
  };
  const prefixSum = (p: number): number => {
    let s = 0;
    for (; p > 0; p -= p & -p) s += sm[p];
    return s;
  };
  let LOG = 0;
  while (1 << (LOG + 1) <= size) LOG++;
  const topSum = (): number => {
    // Fenwick descent: the longest prefix of positions holding fewer than x pairs.
    let p = 0, c = 0;
    for (let b = LOG; b >= 0; b--) {
      const q = p + (1 << b);
      if (q <= size && c + cnt[q] < x) {
        p = q;
        c += cnt[q];
      }
    }
    // Position p + 1 holds the x-th pair (or the window has fewer than x values).
    return prefixSum(Math.min(p + 1, size));
  };

  // Pass 2: slide the window again, now keeping the Fenwick tree in sync.
  freq = new Map<number, number>();
  const change = (v: number, d: number): void => {
    let f = freq.get(v) ?? 0;
    if (f > 0) update(pos.get(key(f, v))!, -1, -f * v);
    f += d;
    freq.set(v, f);
    if (f > 0) update(pos.get(key(f, v))!, 1, f * v);
  };
  const res: number[] = [];
  for (let i = 0; i < n; i++) {
    change(nums[i], 1);
    if (i >= k) change(nums[i - k], -1);
    if (i >= k - 1) res.push(topSum());
  }
  return res;
}
