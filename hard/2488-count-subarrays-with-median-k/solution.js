/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSubarrays = function (nums, k) {
  const pos = nums.indexOf(k);
  // balance = (# values > k) - (# values < k); k is the median iff balance is 0 or 1
  const count = new Map([[0, 1]]);
  let bal = 0;
  for (let i = pos - 1; i >= 0; i--) {
    bal += nums[i] > k ? 1 : -1;
    count.set(bal, (count.get(bal) || 0) + 1);
  }
  let ans = 0;
  bal = 0;
  for (let j = pos; j < nums.length; j++) {
    if (j > pos) bal += nums[j] > k ? 1 : -1;
    ans += (count.get(-bal) || 0) + (count.get(1 - bal) || 0);
  }
  return ans;
};

module.exports = { countSubarrays };
