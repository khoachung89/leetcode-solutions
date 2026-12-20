export function mostCompetitive(nums: number[], k: number): number[] {
  const n = nums.length;
  const stack: number[] = [];
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    // Drop a larger value on top as long as enough elements remain to reach length k.
    while (stack.length && stack[stack.length - 1] > x && stack.length - 1 + (n - i) >= k) stack.pop();
    if (stack.length < k) stack.push(x);
  }
  return stack;
}
