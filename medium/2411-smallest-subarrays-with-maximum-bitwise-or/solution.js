/**
 * @param {number[]} nums
 * @return {number[]}
 */
var smallestSubarrays = function (nums) {
  const n = nums.length;
  const nearest = new Array(31).fill(-1); // nearest[b]: smallest index >= i whose value has bit b
  const ans = new Array(n).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    const x = nums[i];
    for (let b = 0; b < 31; b++) if ((x >> b) & 1) nearest[b] = i;
    let reach = i;
    for (let b = 0; b < 31; b++) if (nearest[b] > reach) reach = nearest[b];
    ans[i] = reach - i + 1;
  }
  return ans;
};

module.exports = { smallestSubarrays };
