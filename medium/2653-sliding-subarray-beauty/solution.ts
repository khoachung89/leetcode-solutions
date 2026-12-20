export function getSubarrayBeauty(nums: number[], k: number, x: number): number[] {
  // Values lie in [-50, 50]: count only the negatives in the window,
  // cnt[v + 50] for v in -50..-1.
  const cnt: number[] = new Array(50).fill(0);
  const ans: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < 0) cnt[nums[i] + 50]++;
    if (i >= k && nums[i - k] < 0) cnt[nums[i - k] + 50]--; // drop the element leaving the window
    if (i >= k - 1) {
      let seen = 0;
      let beauty = 0;
      for (let b = 0; b < 50; b++) {
        // from -50 upward: the x-th smallest negative
        seen += cnt[b];
        if (seen >= x) {
          beauty = b - 50;
          break;
        }
      }
      ans.push(beauty);
    }
  }
  return ans;
}
