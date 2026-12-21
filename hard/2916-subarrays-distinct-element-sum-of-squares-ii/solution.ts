export function sumCounts(nums: number[]): number {
  const MOD = 1000000007;
  const n = nums.length;
  // two Fenwick trees give range add and range sum over cnt[l],
  // the number of distinct values in nums[l..r] for the current right end r
  const b1: number[] = new Array(n + 2).fill(0);
  const b2: number[] = new Array(n + 2).fill(0);
  const update = (tree: number[], i: number, v: number): void => {
    for (; i <= n; i += i & -i) tree[i] += v;
  };
  const query = (tree: number[], i: number): number => {
    let res = 0;
    for (; i > 0; i -= i & -i) res += tree[i];
    return res;
  };
  const prefix = (i: number): number => query(b1, i) * i - query(b2, i); // cnt[1] + ... + cnt[i]
  const rangeAdd = (lo: number, hi: number): void => {
    update(b1, lo, 1);
    update(b1, hi + 1, -1);
    update(b2, lo, lo - 1);
    update(b2, hi + 1, -hi);
  };
  const last = new Map<number, number>();
  let squares = 0; // sum of cnt[l]^2 over l <= r, mod MOD
  let ans = 0;
  for (let r = 1; r <= n; r++) {
    const x = nums[r - 1];
    const p = last.get(x) ?? 0; // 1-based index of the previous x, 0 if none
    // left ends p+1..r gain one distinct value: (c+1)^2 - c^2 = 2c + 1
    const s = (prefix(r) - prefix(p)) % MOD; // exact: at most n^2 = 1e10
    squares = (squares + 2 * s + (r - p)) % MOD;
    rangeAdd(p + 1, r);
    last.set(x, r);
    ans = (ans + squares) % MOD;
  }
  return ans;
}
