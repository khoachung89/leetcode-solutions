export function rotate(nums: number[], k: number): void {
  // Rotating right by k = reverse all, then reverse the first k
  // and the remaining n - k separately.
  const n = nums.length;
  k %= n;
  const reverse = (lo: number, hi: number): void => {
    while (lo < hi) {
      [nums[lo], nums[hi]] = [nums[hi], nums[lo]];
      lo++;
      hi--;
    }
  };
  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);
}
