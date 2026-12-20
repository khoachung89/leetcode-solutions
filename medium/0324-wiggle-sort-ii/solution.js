/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var wiggleSort = function (nums) {
  const s = [...nums].sort((a, b) => a - b);
  const n = nums.length;
  const half = (n + 1) >> 1;
  // Small half goes to even slots, large half to odd slots, both reversed
  // so that equal middle values end up as far apart as possible.
  let k = half - 1;
  for (let i = 0; i < n; i += 2) nums[i] = s[k--];
  k = n - 1;
  for (let i = 1; i < n; i += 2) nums[i] = s[k--];
};

module.exports = { wiggleSort };
