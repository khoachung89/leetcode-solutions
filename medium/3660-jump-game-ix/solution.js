/**
 * @param {number[]} nums
 * @return {number[]}
 */
var maxValue = function (nums) {
  const n = nums.length;
  const pre = new Array(n); // pre[i]: max of nums[0..i]
  let m = nums[0];
  for (let i = 0; i < n; i++) {
    if (nums[i] > m) m = nums[i];
    pre[i] = m;
  }
  const ans = new Array(n);
  ans[n - 1] = pre[n - 1];
  let suf = nums[n - 1]; // min of nums[i+1..n-1]
  for (let i = n - 2; i >= 0; i--) {
    // the prefix 0..i reaches the suffix iff its max beats the suffix min
    ans[i] = pre[i] > suf ? ans[i + 1] : pre[i];
    if (nums[i] < suf) suf = nums[i];
  }
  return ans;
};

module.exports = { maxValue };
