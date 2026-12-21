// floor(mx / v) counts the k >= 1 with mx >= k * v. For each element as the minimum,
// count its subarrays for every threshold k * v; thresholds are answered offline with
// a DSU that deletes positions whose value fell below the threshold.
export function extremumRatioSum(nums: number[]): number {
  const n = nums.length;
  // L[i], R[i]: nearest smaller element on each side (values are distinct)
  const L = new Int32Array(n).fill(-1), R = new Int32Array(n).fill(n);
  const st: number[] = [];
  for (let i = 0; i < n; i++) {
    while (st.length && nums[st[st.length - 1]] > nums[i]) R[st.pop()!] = i;
    L[i] = st.length ? st[st.length - 1] : -1;
    st.push(i);
  }
  // sparse table for range maximum
  const sp: Int32Array[] = [Int32Array.from(nums)];
  for (let j = 1; 1 << j <= n; j++) {
    const prev = sp[j - 1], h = 1 << (j - 1), row = new Int32Array(n - (1 << j) + 1);
    for (let k = 0; k < row.length; k++) row[k] = Math.max(prev[k], prev[k + h]);
    sp.push(row);
  }
  const rangeMax = (a: number, b: number): number => {
    const k = 31 - Math.clz32(b - a + 1);
    return Math.max(sp[k][a], sp[k][b - (1 << k) + 1]);
  };
  let maxv = 0;
  for (const x of nums) if (x > maxv) maxv = x;
  const pos = new Int32Array(maxv + 1).fill(-1);
  for (let i = 0; i < n; i++) pos[nums[i]] = i;
  const buckets: number[][] = Array.from({ length: maxv + 1 }, () => []);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    total += (i - L[i]) * (R[i] - i); // k = 1: every subarray counts once
    const top = rangeMax(L[i] + 1, R[i] - 1);
    for (let t = 2 * v; t <= top; t += v) buckets[t].push(i);
  }
  const left = Int32Array.from({ length: n + 1 }, (_, x) => x); // over x + 1, 0 = none
  const right = Int32Array.from({ length: n + 1 }, (_, x) => x); // over x, n = none
  const find = (par: Int32Array, x: number): number => {
    let root = x;
    while (par[root] !== root) root = par[root];
    while (par[x] !== root) { const nx = par[x]; par[x] = root; x = nx; }
    return root;
  };
  for (let t = 2; t <= maxv; t++) {
    const p = pos[t - 1];
    if (p >= 0) { left[p + 1] = p; right[p] = p + 1; } // value t - 1 drops below the threshold
    for (const i of buckets[t]) {
      const a = Math.max(L[i], find(left, i + 1) - 1); // nearest index left of i with value >= t
      const b = Math.min(R[i], find(right, i)); // nearest index right of i with value >= t
      total += (i - L[i]) * (R[i] - i) - (i - a) * (b - i);
    }
  }
  return total;
}
