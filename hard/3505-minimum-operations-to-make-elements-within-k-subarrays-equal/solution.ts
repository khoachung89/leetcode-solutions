export function minOperations(nums: number[], x: number, k: number): number {
  const n = nums.length;
  const vals = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map<number, number>();
  vals.forEach((v, i) => rank.set(v, i + 1));
  const size = vals.length;
  const cnt: number[] = new Array(size + 1).fill(0); // Fenwick tree of counts
  const sm: number[] = new Array(size + 1).fill(0); // Fenwick tree of sums
  const update = (i: number, c: number, v: number): void => {
    for (; i <= size; i += i & -i) {
      cnt[i] += c;
      sm[i] += v;
    }
  };
  const prefix = (i: number): [number, number] => {
    let c = 0, s = 0;
    for (; i > 0; i -= i & -i) {
      c += cnt[i];
      s += sm[i];
    }
    return [c, s];
  };
  let top = 1;
  while (top * 2 <= size) top *= 2;
  const kth = (need: number): number => {
    // smallest rank whose prefix count reaches need
    let pos = 0;
    for (let step = top; step > 0; step >>= 1) {
      if (pos + step <= size && cnt[pos + step] < need) {
        pos += step;
        need -= cnt[pos];
      }
    }
    return pos + 1;
  };

  // cost[i]: operations to make nums[i .. i + x - 1] equal (to its median)
  const cost: number[] = new Array(n - x + 1).fill(0);
  let total = 0;
  const half = (x + 1) >> 1;
  for (let i = 0; i < n; i++) {
    update(rank.get(nums[i])!, 1, nums[i]);
    total += nums[i];
    if (i >= x) {
      const old = nums[i - x];
      update(rank.get(old)!, -1, -old);
      total -= old;
    }
    if (i >= x - 1) {
      const r = kth(half);
      const med = vals[r - 1];
      const [c1, s1] = prefix(r);
      cost[i - x + 1] = med * c1 - s1 + (total - s1) - med * (x - c1);
    }
  }

  // prev[i]: best cost of the previous number of windows inside the first i elements
  let prev: number[] = new Array(n + 1).fill(0);
  for (let j = 0; j < k; j++) {
    const cur: number[] = new Array(n + 1).fill(Infinity);
    for (let i = x; i <= n; i++) {
      const take = prev[i - x] + cost[i - x];
      cur[i] = Math.min(cur[i - 1], take);
    }
    prev = cur;
  }
  return prev[n];
}
