/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countStableSubarrays = function (nums, queries) {
  const n = nums.length;
  // start[j] / end[j]: first / last index of the maximal non-decreasing run holding j
  const start = new Int32Array(n);
  const end = new Int32Array(n).fill(n - 1);
  for (let j = 1; j < n; j++) start[j] = nums[j - 1] <= nums[j] ? start[j - 1] : j;
  for (let j = n - 2; j >= 0; j--) end[j] = nums[j] <= nums[j + 1] ? end[j + 1] : j;
  // pre[j]: number of stable subarrays ending before index j
  const pre = new Array(n + 1).fill(0);
  for (let j = 0; j < n; j++) pre[j + 1] = pre[j] + (j - start[j] + 1);
  return queries.map(([l, r]) => {
    // inside [l, r] the run holding l is cut at l; later runs are whole
    const m = Math.min(r, end[l]);
    const len = m - l + 1;
    return (len * (len + 1)) / 2 + pre[r + 1] - pre[m + 1];
  });
};

module.exports = { countStableSubarrays };
