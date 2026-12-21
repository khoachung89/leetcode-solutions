export function minMaxSubarraySum(nums: number[], k: number): number {
  const n = nums.length;

  // Count (x, y) with 0 <= x < a, 0 <= y < b and x + y <= k - 1:
  // left extension x, right extension y, subarray length x + y + 1 <= k.
  const pairs = (a: number, b: number): number => {
    const K = k - 1;
    const xmax = Math.min(a - 1, K);
    if (xmax < 0) return 0;
    let res = 0, start = 0;
    const full = Math.min(xmax, K - b + 1); // for x <= full every y in [0, b) fits
    if (full >= 0) {
      res = (full + 1) * b;
      start = full + 1;
    }
    if (start <= xmax) { // here y ranges over [0, K - x]
      const cnt = xmax - start + 1;
      res += ((K - start + 1) + (K - xmax + 1)) * cnt / 2;
    }
    return res;
  };

  // better(p, q): p beats q as the chosen extreme; ties go to the left element.
  const contribution = (better: (p: number, q: number) => boolean): number => {
    const left: number[] = new Array(n), right: number[] = new Array(n);
    let stack: number[] = [];
    for (let i = 0; i < n; i++) {
      while (stack.length && !better(nums[stack[stack.length - 1]], nums[i])) stack.pop();
      left[i] = i - (stack.length ? stack[stack.length - 1] : -1);
      stack.push(i);
    }
    stack = [];
    for (let i = n - 1; i >= 0; i--) {
      while (stack.length && better(nums[i], nums[stack[stack.length - 1]])) stack.pop();
      right[i] = (stack.length ? stack[stack.length - 1] : n) - i;
      stack.push(i);
    }
    let sum = 0;
    for (let i = 0; i < n; i++) sum += nums[i] * pairs(left[i], right[i]);
    return sum;
  };

  return contribution((p, q) => p >= q) + contribution((p, q) => p <= q);
}
