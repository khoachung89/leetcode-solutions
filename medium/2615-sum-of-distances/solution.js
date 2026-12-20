/**
 * @param {number[]} nums
 * @return {number[]}
 */
var distance = function (nums) {
  const positions = new Map();
  for (let i = 0; i < nums.length; i++) {
    let list = positions.get(nums[i]);
    if (!list) positions.set(nums[i], (list = []));
    list.push(i);
  }
  const ans = new Array(nums.length).fill(0);
  for (const idx of positions.values()) {
    let total = 0;
    for (const i of idx) total += i;
    const m = idx.length;
    let leftSum = 0; // sum of the indices before idx[t]
    for (let t = 0; t < m; t++) {
      const i = idx[t];
      const left = i * t - leftSum;
      const right = total - leftSum - i - i * (m - t - 1);
      ans[i] = left + right;
      leftSum += i;
    }
  }
  return ans;
};

module.exports = { distance };
