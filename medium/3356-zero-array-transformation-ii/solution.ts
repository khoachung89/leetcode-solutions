export function minZeroArray(nums: number[], queries: number[][]): number {
  const n = nums.length;
  const diff: number[] = new Array(n + 1).fill(0);
  let power = 0; // total decrement available at index i from the queries taken so far
  let k = 0; // number of queries taken
  for (let i = 0; i < n; i++) {
    power += diff[i];
    while (power < nums[i]) {
      if (k === queries.length) return -1;
      const [l, r, val] = queries[k++];
      if (r < i) continue; // only touches indexes already handled
      if (l <= i) power += val;
      else diff[l] += val;
      diff[r + 1] -= val;
    }
  }
  return k;
}
