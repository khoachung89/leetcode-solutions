function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

// smallest x in [lo, hi] with ok(x), ok monotone false..true
function firstTrue(lo: number, hi: number, ok: (x: number) => boolean): number {
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

// largest x in [lo, hi] with ok(x), ok monotone true..false
function lastTrue(lo: number, hi: number, ok: (x: number) => boolean): number {
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ok(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export function maxValidSplits(nums: number[]): number {
  const n = nums.length;
  const pre: number[] = new Array(n);
  const suf: number[] = new Array(n);
  let g = 0;
  for (let i = 0; i < n; i++) pre[i] = g = gcd(g, nums[i]);
  g = 0;
  for (let i = n - 1; i >= 0; i--) suf[i] = g = gcd(g, nums[i]);

  // sparse table for range gcd
  const table: number[][] = [nums.slice()];
  for (let span = 1; 2 * span <= n; span *= 2) {
    const prev = table[table.length - 1];
    const row: number[] = new Array(n - 2 * span + 1);
    for (let i = 0; i < row.length; i++) row[i] = gcd(prev[i], prev[i + span]);
    table.push(row);
  }
  const rangeGcd = (lo: number, hi: number): number => {
    const lvl = 31 - Math.clz32(hi - lo + 1);
    const row = table[lvl];
    return gcd(row[lo], row[hi - (1 << lvl) + 1]);
  };

  // no removal: valid splits have gcd G on both sides
  const G = pre[n - 1];
  let best = Math.max(0, lastTrue(0, n - 1, (p) => suf[p] === G) - firstTrue(0, n - 1, (p) => pre[p] === G));

  for (let j = 0; j < n; j++) {
    const left = j > 0 ? pre[j - 1] : 0;
    const right = j < n - 1 ? suf[j + 1] : 0;
    const g2 = gcd(left, right);
    // first kept index whose prefix gcd (without j) is already g2
    const L =
      j > 0 && left === g2
        ? firstTrue(0, j - 1, (p) => pre[p] === g2)
        : firstTrue(j + 1, n - 1, (q) => gcd(left, rangeGcd(j + 1, q)) === g2);
    // last kept index whose suffix gcd (without j) is still g2
    const S =
      j < n - 1 && right === g2
        ? lastTrue(j + 1, n - 1, (p) => suf[p] === g2)
        : lastTrue(0, j - 1, (q) => gcd(rangeGcd(q, j - 1), right) === g2);
    const nl = L < j ? L : L - 1;
    const ns = S < j ? S : S - 1;
    best = Math.max(best, ns - nl);
  }
  return best;
}
