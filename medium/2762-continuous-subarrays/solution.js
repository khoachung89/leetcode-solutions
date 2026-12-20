/**
 * @param {number[]} nums
 * @return {number}
 */
var continuousSubarrays = function (nums) {
  const n = nums.length;
  // two monotonic deques of indices stored in arrays with a moving head
  const mx = new Int32Array(n), mn = new Int32Array(n);
  let mxH = 0, mxT = 0, mnH = 0, mnT = 0;
  let left = 0, ans = 0;
  for (let right = 0; right < n; right++) {
    const x = nums[right];
    while (mxT > mxH && nums[mx[mxT - 1]] <= x) mxT--;
    mx[mxT++] = right;
    while (mnT > mnH && nums[mn[mnT - 1]] >= x) mnT--;
    mn[mnT++] = right;
    while (nums[mx[mxH]] - nums[mn[mnH]] > 2) {
      left++;
      if (mx[mxH] < left) mxH++;
      if (mn[mnH] < left) mnH++;
    }
    ans += right - left + 1;
  }
  return ans;
};

module.exports = { continuousSubarrays };
