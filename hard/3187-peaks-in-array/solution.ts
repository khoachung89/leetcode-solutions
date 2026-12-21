export function countOfPeaks(nums: number[], queries: number[][]): number[] {
  const n = nums.length;
  const tree = new Array<number>(n + 1).fill(0); // Fenwick tree over the 0/1 "is a peak" flags
  const add = (i: number, delta: number): void => {
    for (i++; i <= n; i += i & -i) tree[i] += delta;
  };
  const prefix = (i: number): number => { // number of peaks at indexes < i
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const isPeak = (i: number): number =>
    i > 0 && i < n - 1 && nums[i] > nums[i - 1] && nums[i] > nums[i + 1] ? 1 : 0;

  const peak = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    peak[i] = isPeak(i);
    if (peak[i]) add(i, 1);
  }

  const ans: number[] = [];
  for (const [t, a, b] of queries) {
    if (t === 1) {
      // the ends of the subarray can never be peaks
      ans.push(b - a >= 2 ? prefix(b) - prefix(a + 1) : 0);
    } else {
      nums[a] = b;
      for (let i = a - 1; i <= a + 1; i++) {
        if (i < 0 || i >= n) continue;
        const p = isPeak(i);
        if (p !== peak[i]) {
          add(i, p - peak[i]);
          peak[i] = p;
        }
      }
    }
  }
  return ans;
}
